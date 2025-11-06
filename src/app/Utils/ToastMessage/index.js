import Swal from "sweetalert2";

function Message({ type, text, title = false }) {
  if (type == "Success") {
    Swal.fire({
      text,
      icon: "success",
    });
  }

  if (type == "Error") {
    Swal.fire({
      text,
      icon: "error",
    });
  }

  if (type == "Info") {
    Swal.fire({
      text,
      icon: "info",
    });
  }
  // alert(message);
}
export default {
  Success: (text) => Message({ type: "Success", text }),
  Error: (text) => Message({ type: "Error", text }),
  Info: (text) => Message({ type: "Info", text }),
};

// export default ToastMessage;
