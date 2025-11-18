const mysql = require('mysql');
const dotenv = require('dotenv');
let instance = null;
dotenv.config();

const connection = mysql.createConnection({
    host: process.env.HOST,
    user:process.env.USER, 
    password:process.env.PASSWORD,
    database: process.env.DATABASE,
    port: process.env.DB_PORT
});

connection.connect((err) => {
    if (err) {
        console.log(err.message);
    }
    //console.log('db' + connection.state);
});

class DbService {
    static getDbServiceInstance() {
        return instance ? instance : new DbService();
    }

    async getAllData() {
        try{
            const response = await new Promise((resolve, reject) => {
                const query = "SELECT * FROM NAMES;";

                connection.query(query, (err, results) => {
                    if (err) reject(new Error(err.message));
                    resolve(results);
                })
            });
            //console.log(response);    
            return response;
            
        } catch(error) {
            console.log(error);
        }
    }

    async insertNewName(name, description, dateDue) {
        try {
            const dateAdded = new Date();
            const insertId = await new Promise((resolve, reject) => {
                const query = "INSERT INTO names (name, description, due_date) VALUES (?, ?, ?)";

                connection.query(query, [name, description, dateDue], (err, results) => {
                    if (err) {
                        console.log('SQL Error:', err.message);
                        console.log('SQL Code:', err.code);
                        console.log('Query:', query);
                        console.log('Values:', [name, description, dateDue]);
                        reject(new Error(err.message));
                        return;
                    }
                    resolve(results.insertId);
                })
            });
               
            return {
                id:insertId,
                name : name,
                description : description,
                dateDue : dateDue
            };

        } catch(error) {
            console.log('Insert error:', error);
            throw error;
        }
    }

    async deleteRowById(id) {
        try {
            id = parseInt(id, 10);
            const response = await new Promise((resolve, reject) => {
                const query = "DELETE FROM names WHERE id = ?";

                connection.query(query, [id], (err, results) => {
                    if (err) reject(new Error(err.message));
                    resolve(results.affectedRows);
                })
            });
            
            return response === 1 ? true :false;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async updateRowById(id, name, description, dateDue) {
        try {
            id = parseInt(id, 10);
            const response = await new Promise((resolve, reject) => {
                const query = "UPDATE names SET name = ?, description = ?, due_date = ? WHERE id = ?";

                connection.query(query, [name, description, dateDue, id], (err, results) => {
                    if (err) {
                        reject(new Error(err.message));
                        return;
                    }
                    resolve(results.affectedRows);
                })
            });
            
            return response === 1 ? true : false;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async searchByName(name) {
        try{
            const response = await new Promise((resolve, reject) => {
                const query = "SELECT * FROM names WHERE name = ?;";

                connection.query(query, [name], (err, results) => {
                    if (err) reject(new Error(err.message));
                    resolve(results);
                })
            });
               
            return response;
            
        } catch(error) {
            console.log(error);
        }
    }

    async getTasksByDate() {
        try{
            const response = await new Promise((resolve, reject) => {
                const query = "SELECT name, due_date FROM names ORDER BY CASE WHEN due_date IS NULL OR due_date = '' THEN 1 ELSE 0 END, due_date ASC;";

                connection.query(query, (err, results) => {
                    if (err) reject(new Error(err.message));
                    resolve(results);
                })
            });
            return response;
            
        } catch(error) {
            console.log(error);
        }
    }
}

module.exports = DbService;
