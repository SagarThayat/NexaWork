import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MockInterview from './pages/MockInterview';
import ResumeBuilder from './pages/ResumeBuilder';
import ATSChecker from './pages/ATSChecker';
import ResumeFixer from './pages/ResumeFixer';
import Toast from './components/Toast';

function App() {
  const [page, setPage] = useState('home');
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (page === 'mock-interview') return (
    <>
      <Navbar onNavigate={navigate} activePage={page} />
      <MockInterview onNavigate={navigate} showToast={showToast} />
      <Footer onNavigate={navigate} />
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  );

  if (page === 'resume-builder') return (
    <>
      <Navbar onNavigate={navigate} activePage={page} />
      <ResumeBuilder onNavigate={navigate} showToast={showToast} />
      <Footer onNavigate={navigate} />
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  );

  if (page === 'ats-checker') return (
    <>
      <Navbar onNavigate={navigate} activePage={page} />
      <ATSChecker onNavigate={navigate} showToast={showToast} />
      <Footer onNavigate={navigate} />
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  );

  if (page === 'resume-fixer') return (
    <>
      <Navbar onNavigate={navigate} activePage={page} />
      <ResumeFixer onNavigate={navigate} showToast={showToast} />
      <Footer onNavigate={navigate} />
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  );

  return (
    <>
      <Navbar onNavigate={navigate} activePage={page} />
      <Hero onNavigate={navigate} />
      <Services onNavigate={navigate} />
      <About />
      <Portfolio />
      <Testimonials />
      <Contact showToast={showToast} />
      <Footer onNavigate={navigate} />
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </>
  );
}

export default App;
