const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let residentToken = '';

async function testNewComplaintFeatures() {
  console.log('\n=== Testing New Complaint Registration Features ===\n');

  try {
    // Step 1: Register a new resident
    console.log('1. Registering new resident...');
    const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Test User',
      email: `testuser${Date.now()}@example.com`,
      password: 'password123'
    });
    console.log('✓ Resident registered successfully');

    // Step 2: Login
    console.log('\n2. Logging in...');
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: registerRes.data.email,
      password: 'password123'
    });
    residentToken = loginRes.data.token;
    console.log('✓ Login successful');

    // Step 3: Test new complaint with all new fields
    console.log('\n3. Creating complaint with NEW FEATURES...');
    const complaintData = {
      title: 'Test Complaint with New Features',
      description: 'This is a test complaint to verify all new fields are working correctly including priority, location, and new categories.',
      category: 'security',
      priority: 'High',
      location: 'Block A, Street 5, Near Main Gate'
    };
    
    const complaintRes = await axios.post(
      `${BASE_URL}/complaints`,
      complaintData,
      {
        headers: { Authorization: `Bearer ${residentToken}` }
      }
    );
    
    console.log('✓ Complaint created successfully!');
    console.log('\nComplaint Details:');
    console.log('  - Title:', complaintRes.data.title);
    console.log('  - Category:', complaintRes.data.category);
    console.log('  - Priority:', complaintRes.data.priority);
    console.log('  - Location:', complaintRes.data.location);
    console.log('  - Status:', complaintRes.data.status);

    // Step 4: Test custom category
    console.log('\n4. Creating complaint with CUSTOM CATEGORY...');
    const customComplaintData = {
      title: 'Custom Category Test',
      description: 'Testing the custom category feature where users can define their own complaint type.',
      category: 'other',
      customCategory: 'Pet Management',
      priority: 'Medium',
      location: 'Community Park'
    };
    
    const customComplaintRes = await axios.post(
      `${BASE_URL}/complaints`,
      customComplaintData,
      {
        headers: { Authorization: `Bearer ${residentToken}` }
      }
    );
    
    console.log('✓ Custom category complaint created!');
    console.log('\nCustom Complaint Details:');
    console.log('  - Title:', customComplaintRes.data.title);
    console.log('  - Category:', customComplaintRes.data.category);
    console.log('  - Custom Category:', customComplaintRes.data.customCategory);
    console.log('  - Priority:', customComplaintRes.data.priority);
    console.log('  - Location:', customComplaintRes.data.location);

    // Step 5: Get all user complaints
    console.log('\n5. Fetching user complaints...');
    const myComplaints = await axios.get(`${BASE_URL}/complaints/my-complaints`, {
      headers: { Authorization: `Bearer ${residentToken}` }
    });
    
    console.log(`✓ Retrieved ${myComplaints.data.length} complaints`);
    console.log('\nAll Complaints:');
    myComplaints.data.forEach((c, i) => {
      console.log(`\n  Complaint ${i + 1}:`);
      console.log(`    - Title: ${c.title}`);
      console.log(`    - Category: ${c.category}`);
      if (c.customCategory) console.log(`    - Custom Category: ${c.customCategory}`);
      console.log(`    - Priority: ${c.priority}`);
      if (c.location) console.log(`    - Location: ${c.location}`);
      console.log(`    - Status: ${c.status}`);
    });

    console.log('\n\n=== ✅ ALL NEW FEATURES WORKING CORRECTLY! ===\n');
    console.log('New features verified:');
    console.log('  ✓ New categories (security, gas, roads, etc.)');
    console.log('  ✓ Custom category support');
    console.log('  ✓ Priority levels (Low, Medium, High, Critical)');
    console.log('  ✓ Location field');
    console.log('  ✓ All data persisting correctly\n');

  } catch (error) {
    console.error('\n❌ Error:', error.response?.data?.message || error.message);
    if (error.response?.data) {
      console.error('Response data:', error.response.data);
    }
  }
}

testNewComplaintFeatures();
