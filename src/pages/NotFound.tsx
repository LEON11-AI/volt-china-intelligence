import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const NotFound: React.FC = () => (
  <div className="min-h-screen bg-slate-950 font-sans text-slate-200 flex flex-col">
    <Navbar forceDark />
    <main className="flex-1 flex items-center justify-center px-4 py-36 sm:px-6 lg:px-8">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">404 &middot; Page Not Found</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl">This page does not exist.</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          The link you followed may have moved. Choose where you want to go next:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-lg bg-volt px-5 py-3 text-sm font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover">
            Back to Home
          </Link>
          <Link to="/media" className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-volt">
            Sponsorships &amp; Media Kit
          </Link>
          <Link to="/intelligence" className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-volt">
            China Intelligence
          </Link>
          <Link to="/robotics" className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-volt">
            Robotics Access
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
