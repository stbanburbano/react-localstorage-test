export const VisibilityControl = ({ isChecked, setShowCompleted, cleanTasks}) => {

   const handleDelete = () => {

        if (window.confirm("Are you sure you want to delete all done tasks?")){
          cleanTasks();
        }
    };
    
    return (
        <div className="d-flex justify-content-between bg-secondary text-white text-center p-2 border-secundary">


            <div className="form-check form-switch">
  <input
  className="form-check-input"
  type="checkbox"
  checked={isChecked}
  onChange={(e) => setShowCompleted(e.target.checked)}
  cleanTasks={cleanTasks}
  />{""}
     <label >show task done</label>
  </div>

     <button onClick={handleDelete} className="btn btn-danger btn-sm">Clear</button>
</div>
    )
}
   
