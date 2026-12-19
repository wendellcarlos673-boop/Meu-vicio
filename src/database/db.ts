import * as SQLite from 'expo-sqlite';
let dbPromise:Promise<SQLite.SQLiteDatabase>|null=null;
export function db(){if(!dbPromise)dbPromise=SQLite.openDatabaseAsync('meu-vicio.db').then(async d=>{await d.execAsync(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS banks(id TEXT PRIMARY KEY,name TEXT NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,bank_id TEXT NOT NULL,name TEXT NOT NULL,category TEXT NOT NULL,FOREIGN KEY(bank_id) REFERENCES banks(id));
CREATE TABLE IF NOT EXISTS product_rules(id TEXT PRIMARY KEY,product_id TEXT NOT NULL,rate_type TEXT NOT NULL,rate_value REAL NOT NULL,limit_cents INTEGER,excess_rate_value REAL,excess_remunerates INTEGER NOT NULL DEFAULT 1,source_url TEXT,checked_at TEXT,status TEXT NOT NULL,FOREIGN KEY(product_id) REFERENCES products(id));
CREATE TABLE IF NOT EXISTS investments(id TEXT PRIMARY KEY,product_id TEXT NOT NULL,base_date TEXT NOT NULL,base_balance_cents INTEGER NOT NULL,reported_earnings_cents INTEGER,rule_snapshot TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1,FOREIGN KEY(product_id) REFERENCES products(id));
CREATE TABLE IF NOT EXISTS movements(id TEXT PRIMARY KEY,investment_id TEXT NOT NULL,type TEXT NOT NULL CHECK(type IN('APORTE','RETIRADA')),date TEXT NOT NULL,amount_cents INTEGER NOT NULL CHECK(amount_cents>0),FOREIGN KEY(investment_id) REFERENCES investments(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS daily_rates(rate_date TEXT PRIMARY KEY,daily_rate REAL NOT NULL,source TEXT NOT NULL,fetched_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS daily_earnings(investment_id TEXT NOT NULL,rate_date TEXT NOT NULL,earnings_cents INTEGER NOT NULL,balance_cents INTEGER NOT NULL,PRIMARY KEY(investment_id,rate_date),FOREIGN KEY(investment_id) REFERENCES investments(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS sync_state(key TEXT PRIMARY KEY,value TEXT);`);return d;});return dbPromise;}
