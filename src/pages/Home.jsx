import Hero from '../components/Hero.jsx';
import WhatIs from '../components/WhatIs.jsx';
import Benefits from '../components/Benefits.jsx';
import SeeItInAction from '../components/SeeItInAction.jsx';
import WorkflowShowcase from '../components/WorkflowShowcase.jsx';
import WorkflowSteps from '../components/WorkflowSteps.jsx';
import FAQ from '../components/FAQ.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIs />
      <Benefits />
      <SeeItInAction />
      <WorkflowShowcase />
      <WorkflowSteps />
      <FAQ />
    </>
  );
}
