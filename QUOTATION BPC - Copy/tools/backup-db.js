// VACUUM INTO includes committed WAL contents in a consistent SQLite snapshot.
const fs=require('node:fs'),path=require('node:path'),{DatabaseSync}=require('node:sqlite');
const source=path.resolve(process.env.DB_FILE||path.join(__dirname,'../quotes.db'));
const destination=path.resolve(process.argv[2]||path.join(__dirname,'../backups/quotes-'+new Date().toISOString().replace(/[:.]/g,'-')+'.db'));
if(!fs.existsSync(source))throw Error('Database does not exist: '+source);
if(source===destination||fs.existsSync(destination))throw Error('Backup destination exists; choose a new filename.');
fs.mkdirSync(path.dirname(destination),{recursive:true});
const db=new DatabaseSync(source,{readOnly:true});try{db.exec("VACUUM INTO '"+destination.replace(/'/g,"''")+"'");}finally{db.close();}
console.log('Consistent SQLite backup created: '+destination);
