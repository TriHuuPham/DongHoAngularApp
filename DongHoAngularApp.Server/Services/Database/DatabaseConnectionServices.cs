using DongHoAngularApp.Server.Model.Database;
using Newtonsoft.Json;
using System.Data.SqlClient;

namespace DongHoAngularApp.Server.Services.Database
{
    public class DatabaseConnectionServices
    {
        public static DatabaseConnectionModel config_db()
        {
            var sql = Read_jsconfig_DB();
            var db = new DatabaseConnectionModel
            {
                Database = sql.Database,
                Server = sql.Server,
                Username = sql.Username,
                Password = sql.Password,
            };
            return db;
        }
        public class m_Config
        {
            public List<DatabaseConnectionModel>? SQLConn_DB { get; set; }
        }
        public static string Connect_DB()
        {
            DatabaseConnectionModel sql = Read_jsconfig_DB();
            SqlConnection myConnection = new SqlConnection();
            SqlConnectionStringBuilder myBuilder = new SqlConnectionStringBuilder();
            myBuilder.UserID = sql.Username;
            myBuilder.Password = sql.Password;
            myBuilder.InitialCatalog = sql.Database;
            myBuilder.DataSource = sql.Server;
            myBuilder.TrustServerCertificate = true;
            myBuilder.PersistSecurityInfo = true;
            myBuilder.ConnectTimeout = 30;
            myConnection.ConnectionString = myBuilder.ConnectionString;
            return myConnection.ConnectionString;
        }
        public static DatabaseConnectionModel Read_jsconfig_DB()
        {
            try
            {
                DatabaseConnectionModel dt = new DatabaseConnectionModel();
                var path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "appsettings.json");
                using (StreamReader r = new StreamReader(path))
                {
                    string json = r.ReadToEnd();
                    m_Config item = JsonConvert.DeserializeObject<m_Config>(json);

                    var i = item.SQLConn_DB;
                    dt = item.SQLConn_DB[0];
                }
                return dt;
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                throw;
            }

        }
    }
}
