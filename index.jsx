import Layout from "./Layout.jsx";

import Home from "./Home";

import Pricing from "./Pricing";

import Profile from "./Profile";

import Support from "./Support";

import Servers from "./Servers";

import { HashRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Pricing: Pricing,
    
    Profile: Profile,
    
    Support: Support,
    
    Servers: Servers,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>

                    <Route path="/" element={<Home />} />


                <Route path="/home" element={<Home />} />

                <Route path="/pricing" element={<Pricing />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/support" element={<Support />} />

                <Route path="/servers" element={<Servers />} />

            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}