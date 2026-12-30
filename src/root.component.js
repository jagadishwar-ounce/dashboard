import { navigateToUrl } from "single-spa";
import "./root.css";

export default function Root(props) {
  return (
    <>
      <div className="dashb">
        <div className="appBntsContain">
          <div className="dashboard-header">
            <h1 className="heading">Microfrontend Admin Dashboard</h1>
            <p className="subtitle">Manage your applications in one place</p>
          </div>
        </div>
        <div className="appBntsContain">
          <div className="appBtns">
            <button className="app1" onClick={() => navigateToUrl("/app1")}>
              <h3>👤 Users</h3>
              <br></br>
              <p>Open ➡️</p>
            </button>
            <button className="app2" onClick={() => navigateToUrl("/app2")}>
              <h3>📦 Products</h3>
              <br></br>
              <p>Open ➡️</p>
            </button>
            <button className="app3" onClick={() => navigateToUrl("/app3")}>
              <h3>📊 Reports</h3>
              <br></br>
              <p>Open ➡️</p>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
