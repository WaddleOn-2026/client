<?php

    function securityRejectBadOrigin($response) {
        if (empty($_SERVER['HTTP_ORIGIN']) || empty($_SERVER['HTTP_HOST'])) {
            return;
        }

        $originHost = parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST);
        $requestHost = explode(':', $_SERVER['HTTP_HOST'])[0];

        if (!$originHost || strcasecmp($originHost, $requestHost) !== 0) {
            http_response_code(403);
            die(json_encode($response));
        }
    }

    function securityRateLimit($bucket, $limit, $windowSeconds) {
        $file = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'cpi-create-rate-limit.json';
        $key = hash('sha256', $bucket . '|' . securityClientIp());
        $now = time();

        $handle = fopen($file, 'c+');

        if (!$handle) {
            return true;
        }

        flock($handle, LOCK_EX);

        $contents = stream_get_contents($handle);
        $data = json_decode($contents, true);

        if (!is_array($data)) {
            $data = array();
        }

        $attempts = isset($data[$key]) && is_array($data[$key]) ? $data[$key] : array();
        $attempts = array_values(array_filter($attempts, function($timestamp) use ($now, $windowSeconds) {
            return $timestamp > $now - $windowSeconds;
        }));

        if (count($attempts) >= $limit) {
            $data[$key] = $attempts;
            securityWriteRateLimitData($handle, $data);
            flock($handle, LOCK_UN);
            fclose($handle);

            return false;
        }

        $attempts[] = $now;
        $data[$key] = $attempts;

        securityPruneRateLimitData($data, $now);
        securityWriteRateLimitData($handle, $data);

        flock($handle, LOCK_UN);
        fclose($handle);

        return true;
    }

    function securityClientIp() {
        return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    }

    function securityPruneRateLimitData(&$data, $now) {
        foreach ($data as $key => $attempts) {
            if (!is_array($attempts)) {
                unset($data[$key]);
                continue;
            }

            $active = array_values(array_filter($attempts, function($timestamp) use ($now) {
                return $timestamp > $now - 3600;
            }));

            if (count($active)) {
                $data[$key] = $active;
            } else {
                unset($data[$key]);
            }
        }
    }

    function securityWriteRateLimitData($handle, $data) {
        rewind($handle);
        ftruncate($handle, 0);
        fwrite($handle, json_encode($data));
        fflush($handle);
    }

?>
