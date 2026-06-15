import mysql.connector
from mysql.connector import Error

def test_conn(password):
    try:
        connection = mysql.connector.connect(
            host='localhost',
            user='root',
            password=password
        )
        if connection.is_connected():
            print(f"Success with password: '{password}'")
            connection.close()
            return True
    except Error as e:
        print(f"Failed with password: '{password}' - {e}")
    return False

if __name__ == "__main__":
    passwords = ['', 'root', 'password']
    for p in passwords:
        if test_conn(p):
            break
