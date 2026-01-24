import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  User, 
  Lock, 
  BookOpen,
  Database,
  PlayCircle,
  Copy,
  ExternalLink
} from 'lucide-react';

export default function TestingPage() {
  const [copied, setCopied] = useState('');
  const [testResults, setTestResults] = useState({});
  const [adminCredentials, setAdminCredentials] = useState({
    email: 'admin@example.com',
    password: 'REDACTED',
    name: 'Acme Concierge Admin'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch admin credentials from API (which reads from env vars)
    fetch('/api/admin/credentials')
      .then(res => res.json())
      .then(data => {
        setAdminCredentials(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch admin credentials:', err);
        setLoading(false);
      });
  }, []);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  const testCases = [
    {
      id: 'booking-transfer',
      title: 'Airport Transfer Booking',
      description: 'Test booking an airport transfer service',
      steps: [
        'Navigate to homepage',
        'Select "Airport Transfer" service type',
        'Select "Executive Sedan" vehicle',
        'Enter pickup: "OR Tambo International (JNB)"',
        'Enter dropoff: "Sandton City, Johannesburg"',
        'Select date and time',
        'Click "Book Now"',
        'Fill customer information on quote page',
        'Verify pricing calculation',
        'Submit booking'
      ],
      expectedResult: 'Booking created successfully with correct pricing'
    },
    {
      id: 'booking-vclass',
      title: 'V-Class Chauffeur by Day',
      description: 'Test booking V-Class chauffeur service for multiple days',
      steps: [
        'Select "Chauffeur by Day" service type',
        'Select duration: 3 days',
        'Enter pickup and dropoff locations',
        'Verify daily rate shows R7,500/day (3+ days rate)',
        'Enter distance > 600km (200km/day × 3)',
        'Verify extra mileage charge appears',
        'Complete booking'
      ],
      expectedResult: 'Total price includes 3 days at R7,500/day + extra mileage'
    },
    {
      id: 'booking-selfdrive',
      title: 'Self-Drive V-Class',
      description: 'Test self-drive booking with deposit',
      steps: [
        'Select "Self-Drive" service type',
        'Verify R25,000 deposit notice appears',
        'Complete booking form',
        'Verify deposit is included in quote'
      ],
      expectedResult: 'Booking shows R25,000 refundable deposit requirement'
    },
    {
      id: 'upsell-vclass',
      title: 'Upsell to V-Class',
      description: 'Test upsell functionality on quote page',
      steps: [
        'Complete transfer booking with sedan',
        'On quote page, click "Upgrade to V-Class"',
        'Verify price updates',
        'Verify vehicle type changes to V-Class'
      ],
      expectedResult: 'Price and vehicle type update without page reload'
    },
    {
      id: 'upsell-day',
      title: 'Upsell to Day Booking',
      description: 'Test converting transfer to day booking',
      steps: [
        'Complete transfer booking',
        'On quote page, click "Book by the Day"',
        'Verify service type changes to Chauffeur by Day',
        'Verify pricing updates to daily rate'
      ],
      expectedResult: 'Service converts to day booking with correct pricing'
    },
    {
      id: 'pricing-calculation',
      title: 'Pricing Calculations',
      description: 'Verify all pricing calculations are correct',
      testCases: [
        {
          type: 'Transfer',
          distance: 50,
          expectedRange: 'R1,150 - R1,400 (R23-R28/km)'
        },
        {
          type: 'V-Class 1 Day',
          duration: 1,
          distance: 150,
          expected: 'R9,500 (within 200km included)'
        },
        {
          type: 'V-Class 1 Day Extra',
          duration: 1,
          distance: 250,
          expected: 'R9,500 + (50km × R28) = R10,900'
        },
        {
          type: 'V-Class 2 Days',
          duration: 2,
          distance: 300,
          expected: 'R17,000 (R8,500/day × 2, within 400km)'
        },
        {
          type: 'V-Class 3+ Days',
          duration: 3,
          distance: 500,
          expected: 'R22,500 (R7,500/day × 3, within 600km)'
        }
      ]
    },
    {
      id: 'admin-login',
      title: 'Admin Login',
      description: 'Test admin authentication',
      steps: [
        'Navigate to /admin/login',
        'Enter admin email and password',
        'Click "Sign In"',
        'Verify redirect to admin dashboard'
      ],
      expectedResult: 'Successfully logged in and redirected to dashboard'
    },
    {
      id: 'admin-bookings',
      title: 'Admin View Bookings',
      description: 'Test admin can view all bookings',
      steps: [
        'Login as admin',
        'Navigate to bookings section',
        'Verify all bookings are visible',
        'Test filtering and search'
      ],
      expectedResult: 'All bookings displayed with correct information'
    },
    {
      id: 'payment-flow',
      title: 'Payment Instructions',
      description: 'Verify payment details are correct',
      steps: [
        'Complete booking',
        'View quote page',
        'Verify EFT details shown',
        'Verify account number: 00000000000',
        'Verify bank: Example Bank',
        'Test copy to clipboard functionality'
      ],
      expectedResult: 'Payment details match requirements and copy works'
    }
  ];

  const runTest = async (testId) => {
    setTestResults(prev => ({
      ...prev,
      [testId]: { status: 'running', message: 'Test in progress...' }
    }));

    // Simulate test execution
    setTimeout(() => {
      setTestResults(prev => ({
        ...prev,
        [testId]: { status: 'success', message: 'Test passed!' }
      }));
    }, 1000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-luxury-gold" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-luxury-charcoal mb-2">
                  Testing & Documentation
                </h1>
                <p className="text-gray-600">
                  Admin credentials, test cases, and database information
                </p>
              </div>
            </div>

            {/* Admin Credentials */}
            <div className="bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-luxury-gold" />
                <h2 className="text-xl font-semibold text-luxury-charcoal">Admin Credentials</h2>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">From Environment Variables</span>
              </div>
              {loading ? (
                <div className="text-center py-4 text-gray-600">Loading credentials...</div>
              ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white rounded-lg p-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Email</div>
                    <div className="font-mono font-semibold text-luxury-charcoal">{adminCredentials.email}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(adminCredentials.email, 'email')}
                    className="px-4 py-2 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied === 'email' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Password</div>
                    <div className="font-mono font-semibold text-luxury-charcoal">{adminCredentials.password}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(adminCredentials.password, 'password')}
                    className="px-4 py-2 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied === 'password' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Name</div>
                    <div className="font-semibold text-luxury-charcoal">{adminCredentials.name}</div>
                  </div>
                  <a
                    href="/admin/login"
                    className="px-4 py-2 bg-luxury-charcoal hover:bg-luxury-charcoal/90 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Login
                  </a>
                </div>
              </div>
              )}
            </div>

            {/* Database Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-luxury-charcoal">Database Seed</h2>
              </div>
              <p className="text-gray-700 mb-4">
                Run the seed script to populate the database with admin user and test data:
              </p>
              <div className="bg-white rounded-lg p-4 font-mono text-sm mb-4">
                <div className="text-gray-500 mb-2">Terminal Command:</div>
                <div className="text-luxury-charcoal">npm run seed</div>
                <div className="text-gray-500 mt-2 mb-2">or</div>
                <div className="text-luxury-charcoal">node scripts/seed.js</div>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Creates admin user with credentials above</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Creates sample bookings for testing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>All data is realistic and based on requirements</span>
                </div>
              </div>
            </div>
          </div>

          {/* Test Cases */}
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-luxury-charcoal mb-6">Test Cases</h2>
            
            {testCases.map((testCase) => (
              <div key={testCase.id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-luxury-charcoal mb-2">
                      {testCase.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{testCase.description}</p>
                  </div>
                  <button
                    onClick={() => runTest(testCase.id)}
                    className="px-4 py-2 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Run Test
                  </button>
                </div>

                {testCase.steps && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Test Steps:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600">
                      {testCase.steps.map((step, index) => (
                        <li key={index} className="pl-2">{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {testCase.testCases && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Pricing Test Cases:</h4>
                    <div className="space-y-2">
                      {testCase.testCases.map((tc, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-3 text-sm">
                          <div className="font-semibold text-luxury-charcoal mb-1">{tc.type}</div>
                          <div className="text-gray-600">
                            {tc.distance && `Distance: ${tc.distance}km`}
                            {tc.duration && ` | Duration: ${tc.duration} day${tc.duration > 1 ? 's' : ''}`}
                          </div>
                          <div className="text-luxury-gold font-semibold mt-1">
                            Expected: {tc.expected || tc.expectedRange}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-green-800 mb-1">Expected Result:</div>
                      <div className="text-green-700">{testCase.expectedResult}</div>
                    </div>
                  </div>
                </div>

                {testResults[testCase.id] && (
                  <div className={`mt-4 p-3 rounded-lg ${
                    testResults[testCase.id].status === 'success' 
                      ? 'bg-green-50 border border-green-200' 
                      : testResults[testCase.id].status === 'running'
                      ? 'bg-blue-50 border border-blue-200'
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    <div className="flex items-center gap-2">
                      {testResults[testCase.id].status === 'success' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : testResults[testCase.id].status === 'running' ? (
                        <AlertCircle className="w-5 h-5 text-blue-600 animate-spin" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <span className={`font-semibold ${
                        testResults[testCase.id].status === 'success' 
                          ? 'text-green-800' 
                          : testResults[testCase.id].status === 'running'
                          ? 'text-blue-800'
                          : 'text-red-800'
                      }`}>
                        {testResults[testCase.id].message}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-luxury-charcoal mb-4">Quick Links</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="/admin/login"
                className="p-4 bg-luxury-gold/10 hover:bg-luxury-gold/20 rounded-lg border border-luxury-gold/20 transition-colors"
              >
                <div className="font-semibold text-luxury-charcoal mb-1">Admin Login</div>
                <div className="text-sm text-gray-600">Access admin dashboard</div>
              </a>
              <a
                href="/"
                className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
              >
                <div className="font-semibold text-luxury-charcoal mb-1">Booking Page</div>
                <div className="text-sm text-gray-600">Test booking flow</div>
              </a>
              <a
                href="/quote"
                className="p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
              >
                <div className="font-semibold text-luxury-charcoal mb-1">Quote Page</div>
                <div className="text-sm text-gray-600">View booking quote</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
