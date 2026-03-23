/**
 * Auth Middleware: ચેક કરે છે કે યુઝર લોગીન છે કે નહીં.
 * જો લોગીન ન હોય, તો તેને લોગીન પેજ પર રીડાયરેક્ટ કરે છે.
 */

const isAuthenticated = (req, res, next) => {
    // Session માં userId છે કે નહીં તે ચેક કરો
    if (req.session && req.session.userId) {
        // જો યુઝર લોગીન હોય, તો આગળ વધવા દો
        return next();
    } else {
        // જો લોગીન ન હોય, તો લોગીન પેજ પર મોકલી દો
        // અને એક એરર મેસેજ ફ્લેશ કરો (જો ઈચ્છો તો)
        return res.redirect('/login');
    }
};

/**
 * Redirect If Authenticated: 
 * જો યુઝર પહેલેથી લોગીન હોય અને ફરી લોગીન પેજ પર જવાની કોશિશ કરે,
 * તો તેને સીધો ડેશબોર્ડ કે રિપોર્ટ પેજ પર મોકલી દેશે.
 */
const redirectIfAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return res.redirect('/api/attendance/history');
    }
    next();
};

module.exports = { 
    isAuthenticated, 
    redirectIfAuthenticated 
};