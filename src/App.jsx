import Layout from './components/Layout';
import Header from './components/Header';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import Admins from './components/Admins';

function App() {
  return (
    <>
      <ParticlesBackground />
      <Header />
      <Layout>
        <Hero />
        <Admins />
      </Layout>
    </>
  );
}

export default App;