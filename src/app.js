const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const AppError = require('./core/errors/appError');
const sendResponse = require('./shared/utils/responseHandler');
const dashboardRoutes = require('./domains/02_dashboard/dashboard.routes');
// Auth Routes Import
const authRoutes = require('./domains/01_auth/auth.routes');
const placementRoutes = require('./domains/03_placements/placement.routes');
const medicalRoutes = require('./domains/04_medicalOpd/medical.routes');
const gatePassRoutes = require('./domains/05_gatePass/gatePass.routes');
const storeRoutes = require('./domains/06_campusStore/store.routes');
const studyMaterialRoutes = require('./domains/07_studyMaterial/studyMaterial.routes');
const attendanceRoutes = require('./domains/08_attendance/attendance.routes');
const gpaRoutes = require('./domains/09_gpaCalculator/gpaCalculator.routes');
const messMenuRoutes = require('./domains/10_messMenu/messMenu.routes');
const campusEventRoutes = require('./domains/11_campusEvents/campusEvents.routes');
const digitalLibraryRoutes = require('./domains/12_digitalLibrary/digitalLibrary.routes');
const feeRoutes = require('./domains/13_feePortal/fee.routes');
const alumniRoutes = require('./domains/14_alumniNetwork/alumni.routes');
const carbonTrackerRoutes = require('./domains/15_carbonTracker/carbonTracker.routes');
const blockchainLockerRoutes = require('./domains/16_blockchainLocker/blockchainLocker.routes');
const scholarshipRoutes = require('./domains/17_scholarshipHub/scholarshipHub.routes');
const studyBuddyRoutes = require('./domains/18_studyBuddy/studyBuddy.routes');
const coShoppingRoutes = require('./domains/19_coShopping/coShopping.routes');
const autoNegotiatorRoutes = require('./domains/20_autoNegotiator/autoNegotiator.routes');
const zkpVerifyRoutes = require('./domains/21_zkpVerify/zkpVerify.routes');
const prefetchRoutes = require('./domains/22_predictivePrefetch/predictivePrefetch.routes');
const codeReviewerRoutes = require('./domains/23_codeReviewer/codeReviewer.routes');
const laundryRoutes = require('./domains/24_laundryHub/laundry.routes');
const mentalWellnessRoutes = require('./domains/25_mentalWellness/mentalWellness.routes');
const smartLockerRoutes = require('./domains/26_smartLocker/smartLocker.routes');
const app = express();

// 1. Security & Core Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 2. Rate Limiter (DDoS Protection)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests from this IP, please try again after 15 minutes' }
});
app.use('/api/', limiter);

// 3. Health Check / Root Endpoint
app.get('/health', (req, res) => {
  sendResponse(res, 200, true, 'Student Care Backend V3 Engine is running smoothly! 🚀', {
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime()
  });
});

// 4. API Routes Mounting
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/placements', placementRoutes); // <-- Yeh line yahan jodhni thi!
app.use('/api/v1/medical', medicalRoutes);
app.use('/api/v1/gatepass', gatePassRoutes);
app.use('/api/v1/store', storeRoutes);
app.use('/api/v1/studymaterial', studyMaterialRoutes);
app.use('/api/v1/attendance', attendanceRoutes);
app.use('/api/v1/gpa', gpaRoutes);
app.use('/api/v1/messmenu', messMenuRoutes);
app.use('/api/v1/events', campusEventRoutes);
app.use('/api/v1/library', digitalLibraryRoutes);
app.use('/api/v1/fees', feeRoutes);
app.use('/api/v1/alumni', alumniRoutes);
app.use('/api/v1/carbon', carbonTrackerRoutes);
app.use('/api/v1/blockchain-locker', blockchainLockerRoutes);
app.use('/api/v1/scholarships', scholarshipRoutes);
app.use('/api/v1/study-buddy', studyBuddyRoutes);
app.use('/api/v1/co-shopping', coShoppingRoutes);
app.use('/api/v1/auto-negotiator', autoNegotiatorRoutes);
app.use('/api/v1/zkp-verify', zkpVerifyRoutes);
app.use('/api/v1/predictive-prefetch', prefetchRoutes);
app.use('/api/v1/code-reviewer', codeReviewerRoutes);
app.use('/api/v1/laundry', laundryRoutes);
app.use('/api/v1/mental-wellness', mentalWellnessRoutes);
app.use('/api/v1/smart-locker', smartLockerRoutes);
// 5. Handle Undefined Routes (Yeh hamesha routes ke baad aayega)
app.all('*', (req, res, next) => {
  next(new AppError(`Can not find ${req.originalUrl} on this server!`, 404));
});

// 6. Global Error Handling Middleware
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  res.status(err.statusCode).json({
    success: false,
    status: err.status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

module.exports = app;