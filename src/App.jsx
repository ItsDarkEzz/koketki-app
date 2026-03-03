import Layout from './components/Layout';
import Header from './components/Header';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  return (
    <>
      <ParticlesBackground />
      <Header />
      <Layout>
        <div style={{ paddingTop: "100px" }}>
          <h1>KOKETKI</h1>
          <p>App is running</p>
        </div>
      </Layout>
    </>
  );
}

export default App;