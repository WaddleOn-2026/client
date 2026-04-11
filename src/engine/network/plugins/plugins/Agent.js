import Plugin from '../Plugin'


export default class Agent extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'agent_status': this.setAgentStatus
            // todo: epf coins and some other stuff that is related
        }
    }

    get client() {
        return this.world.client
    }

    setAgentStatus(args) {
        this.client.agentStatus = !!args?.agentStatus
        this.interface.main?.showPhone()
    }

}
