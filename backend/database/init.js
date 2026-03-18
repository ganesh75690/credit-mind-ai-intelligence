const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'creditmind.db');

// Create database directory if it doesn't exist
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(DB_PATH);

// Initialize database tables
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT NOT NULL CHECK (role IN ('credit_officer', 'application_manager')),
          first_name TEXT NOT NULL,
          last_name TEXT NOT NULL,
          phone TEXT,
          department TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          is_active BOOLEAN DEFAULT 1
        )
      `);

      // Loan applications table
      db.run(`
        CREATE TABLE IF NOT EXISTS loan_applications (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          application_number TEXT UNIQUE NOT NULL,
          applicant_name TEXT NOT NULL,
          applicant_email TEXT,
          applicant_phone TEXT,
          loan_amount REAL NOT NULL,
          loan_type TEXT NOT NULL,
          loan_purpose TEXT,
          status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected', 'requires_more_info')),
          assigned_officer_id INTEGER,
          assigned_manager_id INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          submitted_at DATETIME,
          reviewed_at DATETIME,
          approved_at DATETIME,
          FOREIGN KEY (assigned_officer_id) REFERENCES users (id),
          FOREIGN KEY (assigned_manager_id) REFERENCES users (id)
        )
      `);

      // Documents table
      db.run(`
        CREATE TABLE IF NOT EXISTS documents (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          application_id INTEGER NOT NULL,
          document_type TEXT NOT NULL,
          document_name TEXT NOT NULL,
          file_path TEXT NOT NULL,
          file_size INTEGER,
          mime_type TEXT,
          uploaded_by INTEGER NOT NULL,
          upload_status TEXT DEFAULT 'pending' CHECK (upload_status IN ('pending', 'processing', 'completed', 'failed')),
          extracted_data TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (application_id) REFERENCES loan_applications (id),
          FOREIGN KEY (uploaded_by) REFERENCES users (id)
        )
      `);

      // AI analysis results table
      db.run(`
        CREATE TABLE IF NOT EXISTS ai_analysis (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          application_id INTEGER NOT NULL,
          analysis_type TEXT NOT NULL,
          confidence_score REAL,
          risk_score REAL,
          recommendation TEXT,
          findings TEXT,
          explanation TEXT,
          model_version TEXT,
          processed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          created_by INTEGER NOT NULL,
          FOREIGN KEY (application_id) REFERENCES loan_applications (id),
          FOREIGN KEY (created_by) REFERENCES users (id)
        )
      `);

      // Credit appraisal memo table
      db.run(`
        CREATE TABLE IF NOT EXISTS credit_appraisal_memos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          application_id INTEGER NOT NULL,
          memo_content TEXT NOT NULL,
          credit_score REAL,
          recommended_amount REAL,
          recommended_tenure INTEGER,
          interest_rate REAL,
          risk_rating TEXT,
          strengths TEXT,
          weaknesses TEXT,
          mitigation_measures TEXT,
          status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')),
          created_by INTEGER NOT NULL,
          approved_by INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          approved_at DATETIME,
          FOREIGN KEY (application_id) REFERENCES loan_applications (id),
          FOREIGN KEY (created_by) REFERENCES users (id),
          FOREIGN KEY (approved_by) REFERENCES users (id)
        )
      `);

      // Activity logs table
      db.run(`
        CREATE TABLE IF NOT EXISTS activity_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          application_id INTEGER,
          action TEXT NOT NULL,
          description TEXT,
          ip_address TEXT,
          user_agent TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id),
          FOREIGN KEY (application_id) REFERENCES loan_applications (id)
        )
      `);

      // OTP table for authentication
      db.run(`
        CREATE TABLE IF NOT EXISTS otp_codes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT NOT NULL,
          otp_code TEXT NOT NULL,
          expires_at DATETIME NOT NULL,
          is_used BOOLEAN DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      console.log('✅ Database tables initialized successfully');
      resolve();
    });
  });
};

// Insert sample data for demo
const insertSampleData = () => {
  return new Promise((resolve, reject) => {
    // Sample users
    const sampleUsers = [
      ['john.doe@creditmind.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'credit_officer', 'John', 'Doe', '+1234567890', 'Credit Analysis'],
      ['jane.smith@creditmind.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'application_manager', 'Jane', 'Smith', '+1234567891', 'Application Management']
    ];

    const insertUser = db.prepare('INSERT OR IGNORE INTO users (email, password, role, first_name, last_name, phone, department) VALUES (?, ?, ?, ?, ?, ?, ?)');
    
    sampleUsers.forEach(user => {
      insertUser.run(user);
    });
    insertUser.finalize();

    // Sample loan applications
    const sampleApplications = [
      ['LA-2024-001', 'Alice Johnson', 'alice@email.com', '+1234567890', 50000, 'Personal Loan', 'Home renovation', 'under_review', 1, 2],
      ['LA-2024-002', 'Bob Williams', 'bob@email.com', '+1234567891', 75000, 'Business Loan', 'Business expansion', 'pending', 1, 2],
      ['LA-2024-003', 'Carol Davis', 'carol@email.com', '+1234567892', 25000, 'Education Loan', 'Higher education', 'approved', 1, 2]
    ];

    const insertApplication = db.prepare('INSERT OR IGNORE INTO loan_applications (application_number, applicant_name, applicant_email, applicant_phone, loan_amount, loan_type, loan_purpose, status, assigned_officer_id, assigned_manager_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    
    sampleApplications.forEach(app => {
      insertApplication.run(app);
    });
    insertApplication.finalize();

    console.log('✅ Sample data inserted successfully');
    resolve();
  });
};

module.exports = {
  initDatabase,
  insertSampleData,
  db
};
