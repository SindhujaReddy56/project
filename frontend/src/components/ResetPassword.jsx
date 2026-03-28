import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

function ResetPassword() {

const { token } = useParams();
const [password, setPassword] = useState("");

const handleReset = async (e) => {
e.preventDefault();


try {

  const res = await axios.post(
    `http://localhost:5000/api/auth/reset-password/${token}`,
    { password }
  );

  alert(res.data.message);

} catch (err) {
  console.error(err);
  alert("Unable to reset password");
}


};

return (
<> <Navbar />

```
  <div className="login-page">
    <div className="login-card">

      <h2>Reset Password</h2>

      <form onSubmit={handleReset}>

        <input
          type="password"
          placeholder="Enter new password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Reset Password
        </button>

      </form>

    </div>
  </div>
</>


);
}

export default ResetPassword;
