const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
let adminToken = '';
let staffToken = '';
let residentToken = '';
let staffId = '';
let complaintId = '';

// Color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logTest(testName) {
  console.log(`\n${'='.repeat(60)}`);
  log(`Testing: ${testName}`, 'blue');
  console.log('='.repeat(60));
}

async function test1_AdminLogin() {
  logTest('1. Admin Login');
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@gmail.com',
      password: 'admin123'
    });
    adminToken = response.data.token;
    log('✓ Admin login successful', 'green');
    log(`Token: ${adminToken.substring(0, 20)}...`, 'yellow');
    log(`Role: ${response.data.role}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Admin login failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test2_RegisterResident() {
  logTest('2. Register Resident');
  try {
    const response = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    log('✓ Resident registration successful', 'green');
    log(`User: ${response.data.name} (${response.data.email})`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Resident registration failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test3_ResidentLogin() {
  logTest('3. Resident Login');
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'john@example.com',
      password: 'password123'
    });
    residentToken = response.data.token;
    log('✓ Resident login successful', 'green');
    log(`Token: ${residentToken.substring(0, 20)}...`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Resident login failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test4_CreateStaff() {
  logTest('4. Create Staff (Admin)');
  try {
    const response = await axios.post(
      `${BASE_URL}/admin/staff`,
      {
        name: 'Staff Member',
        email: 'staff@example.com',
        password: 'staff123'
      },
      {
        headers: { Authorization: `Bearer ${adminToken}` }
      }
    );
    staffId = response.data._id;
    log('✓ Staff creation successful', 'green');
    log(`Staff ID: ${staffId}`, 'yellow');
    log(`Staff: ${response.data.name} (${response.data.email})`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Staff creation failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test5_StaffLogin() {
  logTest('5. Staff Login');
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'staff@example.com',
      password: 'staff123'
    });
    staffToken = response.data.token;
    log('✓ Staff login successful', 'green');
    log(`Token: ${staffToken.substring(0, 20)}...`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Staff login failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test6_GetAllStaff() {
  logTest('6. Get All Staff (Admin)');
  try {
    const response = await axios.get(`${BASE_URL}/admin/staff`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    log('✓ Get all staff successful', 'green');
    log(`Total staff: ${response.data.length}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get all staff failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test7_CreateComplaint() {
  logTest('7. Create Complaint (Resident)');
  try {
    const response = await axios.post(
      `${BASE_URL}/complaints`,
      {
        title: 'Water Supply Issue',
        description: 'No water supply in my area for 2 days',
        category: 'water'
      },
      {
        headers: { Authorization: `Bearer ${residentToken}` }
      }
    );
    complaintId = response.data._id;
    log('✓ Complaint creation successful', 'green');
    log(`Complaint ID: ${complaintId}`, 'yellow');
    log(`Title: ${response.data.title}`, 'yellow');
    log(`Status: ${response.data.status}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Complaint creation failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test8_GetUserComplaints() {
  logTest('8. Get User Complaints (Resident)');
  try {
    const response = await axios.get(`${BASE_URL}/complaints/my-complaints`, {
      headers: { Authorization: `Bearer ${residentToken}` }
    });
    log('✓ Get user complaints successful', 'green');
    log(`Total complaints: ${response.data.length}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get user complaints failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test9_GetAllComplaints() {
  logTest('9. Get All Complaints (Admin)');
  try {
    const response = await axios.get(`${BASE_URL}/admin/complaints`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    log('✓ Get all complaints successful', 'green');
    log(`Total complaints: ${response.data.length}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get all complaints failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test10_AssignComplaint() {
  logTest('10. Assign Complaint to Staff (Admin)');
  try {
    const response = await axios.put(
      `${BASE_URL}/admin/complaints/${complaintId}/assign`,
      { staffId },
      {
        headers: { Authorization: `Bearer ${adminToken}` }
      }
    );
    log('✓ Complaint assignment successful', 'green');
    log(`Assigned to: ${response.data.staff.name}`, 'yellow');
    log(`Status: ${response.data.status}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Complaint assignment failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test11_GetAssignedComplaints() {
  logTest('11. Get Assigned Complaints (Staff)');
  try {
    const response = await axios.get(`${BASE_URL}/staff/assigned-complaints`, {
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    log('✓ Get assigned complaints successful', 'green');
    log(`Total assigned: ${response.data.length}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get assigned complaints failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test12_UpdateComplaintStatus() {
  logTest('12. Update Complaint Status (Staff)');
  try {
    const response = await axios.put(
      `${BASE_URL}/complaints/${complaintId}/status`,
      { status: 'Resolved' },
      {
        headers: { Authorization: `Bearer ${staffToken}` }
      }
    );
    log('✓ Complaint status update successful', 'green');
    log(`New status: ${response.data.status}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Complaint status update failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test13_GetDashboardStats() {
  logTest('13. Get Dashboard Statistics (Admin)');
  try {
    const response = await axios.get(`${BASE_URL}/admin/dashboard-stats`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    log('✓ Get dashboard stats successful', 'green');
    log(`Total Complaints: ${response.data.totalComplaints}`, 'yellow');
    log(`Pending: ${response.data.pendingComplaints}`, 'yellow');
    log(`In Progress: ${response.data.inProgressComplaints}`, 'yellow');
    log(`Resolved: ${response.data.resolvedComplaints}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get dashboard stats failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test14_GetUserProfile() {
  logTest('14. Get User Profile (Authenticated)');
  try {
    const response = await axios.get(`${BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    log('✓ Get user profile successful', 'green');
    log(`Name: ${response.data.name}`, 'yellow');
    log(`Email: ${response.data.email}`, 'yellow');
    log(`Role: ${response.data.role}`, 'yellow');
    return true;
  } catch (error) {
    log(`✗ Get user profile failed: ${error.response?.data?.message || error.message}`, 'red');
    return false;
  }
}

async function test15_UnauthorizedAccess() {
  logTest('15. Test Unauthorized Access (No Token)');
  try {
    await axios.get(`${BASE_URL}/admin/complaints`);
    log('✗ Unauthorized access should have been blocked', 'red');
    return false;
  } catch (error) {
    if (error.response?.status === 401) {
      log('✓ Unauthorized access correctly blocked', 'green');
      return true;
    }
    log(`✗ Unexpected error: ${error.message}`, 'red');
    return false;
  }
}

async function test16_RoleBasedAccess() {
  logTest('16. Test Role-Based Access (Resident accessing Admin route)');
  try {
    await axios.get(`${BASE_URL}/admin/complaints`, {
      headers: { Authorization: `Bearer ${residentToken}` }
    });
    log('✗ Role-based access should have been blocked', 'red');
    return false;
  } catch (error) {
    if (error.response?.status === 403) {
      log('✓ Role-based access correctly blocked', 'green');
      return true;
    }
    log(`✗ Unexpected error: ${error.message}`, 'red');
    return false;
  }
}

async function runAllTests() {
  console.log('\n');
  log('╔════════════════════════════════════════════════════════════╗', 'blue');
  log('║     COMMUNITY COMPLAINT MANAGEMENT SYSTEM - API TESTS      ║', 'blue');
  log('╚════════════════════════════════════════════════════════════╝', 'blue');
  console.log('\n');

  const tests = [
    test1_AdminLogin,
    test2_RegisterResident,
    test3_ResidentLogin,
    test4_CreateStaff,
    test5_StaffLogin,
    test6_GetAllStaff,
    test7_CreateComplaint,
    test8_GetUserComplaints,
    test9_GetAllComplaints,
    test10_AssignComplaint,
    test11_GetAssignedComplaints,
    test12_UpdateComplaintStatus,
    test13_GetDashboardStats,
    test14_GetUserProfile,
    test15_UnauthorizedAccess,
    test16_RoleBasedAccess
  ];

  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    const result = await test();
    if (result) {
      passed++;
    } else {
      failed++;
    }
    await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tests
  }

  console.log('\n');
  log('╔════════════════════════════════════════════════════════════╗', 'blue');
  log('║                      TEST SUMMARY                          ║', 'blue');
  log('╚════════════════════════════════════════════════════════════╝', 'blue');
  console.log('\n');
  log(`Total Tests: ${tests.length}`, 'yellow');
  log(`Passed: ${passed}`, 'green');
  log(`Failed: ${failed}`, failed > 0 ? 'red' : 'green');
  log(`Success Rate: ${((passed / tests.length) * 100).toFixed(2)}%`, failed > 0 ? 'yellow' : 'green');
  console.log('\n');

  if (failed === 0) {
    log('🎉 ALL TESTS PASSED! The application is working correctly.', 'green');
  } else {
    log('⚠️  Some tests failed. Please review the errors above.', 'red');
  }
  console.log('\n');
}

// Run tests
runAllTests().catch(error => {
  log(`\n✗ Test execution failed: ${error.message}`, 'red');
  process.exit(1);
});
