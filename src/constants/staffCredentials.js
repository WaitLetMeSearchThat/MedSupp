// Staff credentials constants for office kiosk authentication
// These are placeholder credentials - replace with DB integration when available

export const OFFICE_STAFF = [
  {
    id: 1,
    username: 'billing1',
    password: 'bill123',
    office: 'Billing',
    name: 'John Smith',
    role: 'Staff'
  },
  {
    id: 2,
    username: 'billing2',
    password: 'bill123',
    office: 'Billing',
    name: 'Emily Brown',
    role: 'Staff'
  },
  {
    id: 3,
    username: 'claims1',
    password: 'claim123',
    office: 'Claims',
    name: 'Jane Doe',
    role: 'Staff'
  },
  {
    id: 4,
    username: 'claims2',
    password: 'claim123',
    office: 'Claims',
    name: 'Robert Wilson',
    role: 'Staff'
  },
  {
    id: 5,
    username: 'admit1',
    password: 'admit123',
    office: 'Admitting',
    name: 'Mike Johnson',
    role: 'Staff'
  },
  {
    id: 6,
    username: 'admit2',
    password: 'admit123',
    office: 'Admitting',
    name: 'Lisa Anderson',
    role: 'Staff'
  },
  {
    id: 7,
    username: 'cashier1',
    password: 'cash123',
    office: 'Cashier',
    name: 'Sarah Wilson',
    role: 'Staff'
  },
  {
    id: 8,
    username: 'cashier2',
    password: 'cash123',
    office: 'Cashier',
    name: 'David Lee',
    role: 'Staff'
  }
]

export const ADMIN_STAFF = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    name: 'System Administrator',
    role: 'Admin'
  }
]

export const getStaffByCredentials = (username, password) => {
  // Check office staff
  const officeStaff = OFFICE_STAFF.find(
    staff => staff.username.toLowerCase() === username.toLowerCase() && staff.password === password
  )
  if (officeStaff) return officeStaff
  
  // Check admin staff
  const admin = ADMIN_STAFF.find(
    admin => admin.username.toLowerCase() === username.toLowerCase() && admin.password === password
  )
  if (admin) return admin
  
  return null
}

export const getStaffByOffice = (office) => {
  return OFFICE_STAFF.filter(staff => staff.office === office)
}

export const setOfficeOnDuty = (staff) => {
  const onDuty = {
    id: staff.id,
    username: staff.username,
    name: staff.name,
    office: staff.office,
    role: staff.role,
    timestamp: new Date().toISOString()
  }
  localStorage.setItem('rmciOfficeOnDuty', JSON.stringify(onDuty))
  return onDuty
}

export const getOfficeOnDuty = () => {
  const saved = localStorage.getItem('rmciOfficeOnDuty')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch (e) {
      return null
    }
  }
  return null
}

export const clearOfficeOnDuty = () => {
  localStorage.removeItem('rmciOfficeOnDuty')
}

