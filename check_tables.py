
from database import engine
from models import Base
from sqlalchemy import inspect

Base.metadata.create_all(bind=engine)

print("Tables in metadata:")
print(Base.metadata.tables.keys())

print("Tables in database:")
print(inspect(engine).get_table_names())