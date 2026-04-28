import './patches/patches'

import Boot from '@engine/boot/Boot'
import InterfaceController from '@engine/interface/InterfaceController'
import MemoryManager from '@engine/memory/MemoryManager'
import RuffleController from '@engine/ruffle/RuffleController'
import WorldController from '@engine/world/WorldController'

import Network from '@engine/network/Network'
import registerNinePatchContainerFactory from '@engine/utils/ninepatch/registerNinePatchContainerFactory'
import SoundManager from '@engine/sound/SoundManager'

import game from './data/game'
import './styles/game.css'


export default class Game extends Phaser.Game {

    constructor(config) {
        super(config)

        this.logBanner()

        // Removes focus from active element
        this.canvas.addEventListener('click', () => document.activeElement.blur())

        this.crumbs = config.crumbs
        this.network = new Network(this)

        // howler.js based sound manager
        this.soundManager = new SoundManager(this)

        registerNinePatchContainerFactory()

        // Add initial scenes
        this.scene.add('InterfaceController', InterfaceController)
        this.scene.add('MemoryManager', MemoryManager)
        this.scene.add('RuffleController', RuffleController)
        this.scene.add('WorldController', WorldController)

        // Start boot
        this.scene.add('Boot', Boot, true)

        this.setupDisneyBridge()
    }

    logBanner() {
        // Please leave this line here for credit purposes
        console.log('%cYukon Client\nhttps://github.com/wizguin/yukon', 'font-size: 25px;')
        console.log(`Version ${VERSION}`)
    }

    setupDisneyBridge() {
        this.bindDisneyBridgeTargets()
        this.setupDisneyPointerDetection()

        // Delegate UI styling to BuddiesController (called after a brief delay for scene initialization)
        setTimeout(() => {
            const buddies = this.scene.keys?.InterfaceController?.buddies
            buddies?.styleDisneyHudNotification?.()
        }, 100)
    }

    bindDisneyBridgeTargets() {
        const targets = [
            document.getElementById('cp_flash'),
            window.Disney?.Social?.getLandDOMElement?.(),
            this.canvas,
            this.canvas?.parentElement,
        ].filter(Boolean)

        // Attach bridge methods to each target
        targets.forEach((target) => this.attachDisneyBridgeTo(target))
        if (!document.getElementById('cp_flash')) this.observeDisneyElementCreation()
    }

    observeDisneyElementCreation() {
        // Use MutationObserver instead of setTimeout retries for cleaner code
        const observer = new MutationObserver((mutations) => {
            const cpFlash = document.getElementById('cp_flash')
            if (cpFlash) {
                this.attachDisneyBridgeTo(cpFlash)
                observer.disconnect()
            }
        })

        observer.observe(document.body, { childList: true, subtree: true })

        // Safety timeout to stop observing after 5 seconds
        setTimeout(() => observer.disconnect(), 5000)
    }

    setupDisneyPointerDetection() {
        // HUD selector IDs to detect interactive overlay clicks
        const DISNEY_SELECTORS = [
            '#D_F_FriendSection',
            '#D_F_FriendsPanel',
            '#D_F_ContextNotification',
            '#D_F_NotificationPanel',
            '#D_F_AddFriendPanel',
            '#D_F_HudNotification',
        ]

        document.addEventListener('mousedown', (event) => {
            const isDisneyClick = this.isClickOnDisneyUI(event, DISNEY_SELECTORS)
            document.dispatchEvent(new CustomEvent('disneyUIPointerDown', { detail: { isDisneyClick } }))
        }, true)
    }

    isClickOnDisneyUI(event, selectors) {
        const target = event?.target
        const path = event?.composedPath?.() || []
        const matchesSelector = selectors.some((selector) => target?.closest?.(selector))
        const matchesPath = path.some((node) => {
            return selectors.some((selector) => {
                const id = selector.startsWith('#') ? selector.slice(1) : selector
                return node?.id === id
            })
        })

        return matchesSelector || matchesPath
    }

    styleDisneyHudNotification() {
        const hudNotification = document.getElementById('D_F_HudNotification')
        if (hudNotification) {
            hudNotification.style.cursor = 'default'
        }

        const interactiveSelectors = [
            '#D_F_HudNotifBubble',
            '#D_F_HudNotifCard',
            '#D_F_HudNotifAvatar',
            '#D_F_HudNotifBtns',
            '#D_F_HudNotifJump',
            '#D_F_HudNotifBtnJ',
            '#D_F_HudNotifClose',
        ]

        for (const selector of interactiveSelectors) {
            const element = document.querySelector(selector)
            if (element) {
                element.style.cursor = 'pointer'
            }
        }
    }

    attachDisneyBridgeTo(target) {
        if (!target) return

        target.classList?.add('disney_land_clubpenguin_player')

        // Bridge for HUD event handler
        target.friendsEventHandler = (eventName, eventArgs = []) => {
            const interfaceScene = this.scene.keys?.InterfaceController
            const buddies = interfaceScene?.buddies
            buddies?.handleBridgeEvent?.(eventName, eventArgs)
        }

        // Network bridge methods for buddy interactions
        target.sendBuddyRequest = (swid) => this.sendBuddyMessage('buddy_request', swid)
        target.sendAcceptBuddyRequest = (swid) => this.sendBuddyMessage('buddy_accept', swid)
        target.sendRejectBuddyRequest = (swid) => this.sendBuddyMessage('buddy_reject', swid)
        target.sendToggleBestFriend = (swid) => {
            const id = parseInt(swid, 10)
            if (Number.isFinite(id)) {
                const buddies = this.scene.keys?.InterfaceController?.buddies
                buddies?.toggleLocalBestBuddy?.(id)
            }

            this.sendBuddyMessage('buddy_toggle_best_friend', swid)
        }

        // unused for now
        target.sendToggleBestCharacter = () => {}
    }

    sendBuddyMessage(messageType, swid) {
        const id = parseInt(swid, 10)
        if (!Number.isFinite(id)) return
        this.network.send(messageType, { id })
    }

}

window.onload = () => {
    new Game(game)
}
