const express =  require('express');
const app = express();
const studentsRoutes = require('./routes/studentRoutes');
const logger = require('./middleware/logger');
app.use(express.json());
app.use(logger);
app.use('/students', studentsRoutes);

app.listen(3000, () => {
    console.groupCollapsed("Server is running on port 3000");

});