from all_files import app,db

with app.app_context():
    db.create_all()

if __name__=="__main__": # check file is imported or run directly
    app.run(debug=True)# starts Flask server
#if imported the label will different

