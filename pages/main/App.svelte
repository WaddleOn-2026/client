<script>
    import Router from 'svelte-spa-router';

    import About from './elements/About.svelte';
    import Community from './elements/Community.svelte';
    import Help from './elements/Help.svelte';
    import Home from './elements/Home.svelte';
    import PrivacyPolicy from './elements/PrivacyPolicy.svelte';
    import TermsOfUse from './elements/TermsOfUse.svelte';
    import WhatsNew from './elements/WhatsNew.svelte';

    const routes = {
        '/': Home,
        '/about': About,
        '/community': Community,
        '/help': Help,
        '/privacy-policy': PrivacyPolicy,
        '/terms-of-use': TermsOfUse,
        '/whats-new': WhatsNew
    };
</script>

<Router {routes} />