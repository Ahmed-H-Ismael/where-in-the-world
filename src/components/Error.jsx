import { useNavigate, useRouteError } from "react-router-dom";
import Button from "./Button";
function Error() {
  const error = useRouteError();
  const navigate = useNavigate();
  function backBtn() {
    navigate(-1);
  }
  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>{error.data || error.message}</p>

      <Button backBtn={backBtn} />
    </div>
  );
}

export default Error;
