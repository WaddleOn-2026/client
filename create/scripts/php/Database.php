<?php

    class Database {

        const HOST = '127.0.0.1';
        const USER = 'root';
        const PASSWORD = 'password';
        const DATABASE = 'yukon';
        const MIN_USER_ID = 1000000;
        const MAX_USER_ID = 9999999;

        function __construct() {
            $this->db = new mysqli(self::HOST, self::USER, self::PASSWORD, self::DATABASE);

            if ($this->db->connect_error) {
                $this->dieWithMessage('username', 'Failed to connect.');
            }
        }

        function userExists($username) {
            $statement = $this->db->prepare('SELECT * FROM users WHERE username = ?');
            $statement->bind_param('s', $username);
            $statement->execute();

            $result = $statement->get_result();

            if ($result->num_rows) {
                return true;
            }
        }

        function insertUser($username, $email, $password, $color) {
            if ($this->userExists($username)) {
                $this->dieWithMessage('username', 'That username is already taken.');
            }

            $id = $this->generateUserId();
            $password = $this->hashPassword($password);

            $statement = $this->db->prepare('INSERT INTO users (id, username, email, password, color) VALUES (?, ?, ?, ?, ?)');
            $statement->bind_param('isssi', $id, $username, $email, $password, $color);

            if (!$statement->execute()) {
                $this->dieWithMessage('username', 'There was an error.');
            }

            $this->dieWithMessage('success', true);
        }

        function generateUserId() {
            for ($attempts = 0; $attempts < 50; $attempts++) {
                $id = random_int(self::MIN_USER_ID, self::MAX_USER_ID);

                if (!$this->userIdExists($id)) {
                    return $id;
                }
            }

            $this->dieWithMessage('username', 'There was an error.');
        }

        function userIdExists($id) {
            $statement = $this->db->prepare('SELECT id FROM users WHERE id = ?');
            $statement->bind_param('i', $id);
            $statement->execute();

            $result = $statement->get_result();

            return boolval($result->num_rows);
        }

        function hashPassword($password) {
            $password = password_hash($password, PASSWORD_BCRYPT);

            return str_replace('$2y$', '$2a$', $password);
        }

        function dieWithMessage($key, $message) {
            die(json_encode(array($key => $message)));
        }

    }

?>
