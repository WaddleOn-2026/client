/** Stub Disney dlsnetwork fetch/XHR so legacy SWFs do not hang on CORS. */
export default function installDisneyMinigameApiStub() {
    if (window.__cpiMinigameApiStub) return
    window.__cpiMinigameApiStub = true

    const ok = 'success=1&status=0&ec=0&em='
    const isDisney = (url) => typeof url === 'string' && url.includes('dlsnetwork')

    const fetch = window.fetch.bind(window)
    window.fetch = (input, init) => {
        const url = typeof input === 'string' ? input : input?.url
        if (isDisney(url)) {
            return Promise.resolve(new Response(ok, { status: 200 }))
        }
        return fetch(input, init)
    }

    const open = XMLHttpRequest.prototype.open
    const send = XMLHttpRequest.prototype.send

    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
        this.__cpiUrl = url
        return open.call(this, method, url, ...rest)
    }

    XMLHttpRequest.prototype.send = function (...args) {
        if (!isDisney(this.__cpiUrl)) {
            return send.apply(this, args)
        }

        queueMicrotask(() => {
            Object.defineProperty(this, 'status', { value: 200, configurable: true })
            Object.defineProperty(this, 'readyState', { value: 4, configurable: true })
            Object.defineProperty(this, 'responseText', { value: ok, configurable: true })
            this.dispatchEvent(new Event('load'))
        })
    }
}
