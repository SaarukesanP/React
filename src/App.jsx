import './App.css'
import BasicProps from './components/BasicProps.jsx';
import ComplexProps from './components/ComplexProps.jsx';
import RefProps from './components/RefProps.jsx';
import ThemeToggler, { ThemeProvider, useTheme } from './components/ThemeToggler.jsx';
import ChildrenProps from './components/ChildrenProps.jsx';

function Navigation() {
  const isDark = true;

  const section = [
    { id: 'basic', label: 'Basic Props', icon: '⭐' },
    { id: 'ref', label: 'ref Props', icon: '🔔' },
    { id: 'children', label: 'children Props', icon: '🛒' },
    { id: 'complex', label: 'complex Props', icon: '⚙️' },
    { id: 'theme', label: 'theme Props', icon: '❤️' },
  ]

  return (
    <nav className={`sticky top-0 z-50 shadow-md`}>
      <div>
        <div className={`flex flex-wrap gap-2 justify-center`}>
          {section.map((section) => (
            <button
              className={`px-4 py-2 rounded-lg font-medium bg-blue-800 text-white mr-2 mt-2 hover:bg-sky-700`}
              key={section.id}>
              <span>{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

function AppContent() {
  //const isDark = true;
  const {isDark} = useTheme();
  return (
    <div className={`min-h-screen bg-gray-800`}>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <header className={`text-center mb-12 transition-colors ${isDark ? "text-white" : "text-gray-800"}`}>
          <h1 className='text-5xl font-bold mb-4'>React Props Explained</h1>
          <p className={`text-xl ${isDark ? "text-gray-300" : "text-gray-600"}`}>A guide for understanding props</p>
        </header>
        <div className='space-y-8'>
          <div id='basic' className='scroll-mt-200'>
            <BasicProps />
          </div>
          <div id='basic' className='scroll-mt-200'>
            <ComplexProps />
          </div>
          <div id='basic' className='scroll-mt-200'>
            <RefProps />
          </div>
          <div id='basic' className='scroll-mt-200'>
            <ThemeToggler />
          </div>
          <div id='basic' className='scroll-mt-200'>
            <ChildrenProps />
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {

  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
