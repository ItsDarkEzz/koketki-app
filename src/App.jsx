import Layout from './components/Layout';
import Header from './components/Header';

function App() {
  return (
    <>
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