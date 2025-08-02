import {Pool} from 'pg';

const pool = new Pool({
    user: 'postgres',
    password: 'Farhan@24',
    host: 'localhost',
    port: 5432,
    database: 'whisperdb'
})

export default pool;