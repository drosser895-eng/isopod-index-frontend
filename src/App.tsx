import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './router'; // Import the centralized routes
import ScrollToTopButton from './components/common/ScrollToTopButton'; // Import ScrollToTopButton
import ErrorBoundary from './components/common/ErrorBoundary'; // Import ErrorBoundary
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <ErrorBoundary> {/* Wrap AppRoutes with ErrorBoundary */}
            <AppRoutes /> {/* Use the centralized routes */}
          </ErrorBoundary>
        </main>
        <Footer />
        <ScrollToTopButton /> {/* Add ScrollToTopButton */}
      </div>
    </Router>
  );
}

export default App;
