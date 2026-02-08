import React from 'react';

function SignUp() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4">
            <h2 className="mb-3">Sign Up</h2>
            <p>Este es un formulario de registro ejemplo (placeholder).</p>
            <form>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary">Create account</button>
            </form>
            <div className="mt-3">
              <a href="#/" className="text-warning">Volver</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
