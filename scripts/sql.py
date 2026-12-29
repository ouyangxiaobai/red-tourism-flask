import os
import pymysql

class SQL:

    def __init__(self):
        self.host = "localhost"
        self.username = os.environ["DB_USERNAME"]
        self.password = os.environ["DB_PASSWORD"]
        self.database = "hslyjd"
        self.conn = None
        self.cursor = None
        self.charset = 'utf8'

    def connect(self):
        self.conn = pymysql.connect(host=self.host, user=self.username, password=self.password, database=self.database)

    def execute(self, str):
        if self.conn is None:
            self.connect()
        self.cursor = self.conn.cursor()
        self.cursor.execute(str)
        self.conn.commit()

    def query(self, str):
        if self.conn is None:
            self.connect()
        self.cursor = self.conn.cursor()
        self.cursor.execute(str)
        return self.cursor.fetchall()

    def close(self):
        self.cursor.close()
        self.conn.close()


if __name__ == '__main__':
    sql = SQL()
    now_news_tuple = sql.query('select title, url from now_news where title != "";')
    now_news_dict = dict()
    for news in now_news_tuple:
        now_news_dict[news[0]] = news[1]
    print(now_news_dict)
