import Layout from './components/Layout';
import Header from './components/Header';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import Admins from './components/Admins';
import Members from './components/Members';
import Feed from './components/Feed';
import Activity from './components/Activity';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <ParticlesBackground />
      <Header />
      <Layout>
        <Hero />
        <Admins />
        <Members />
        <Activity />
        <Feed />
      </Layout>
      <Footer />
    </>
  );
}

export default App;