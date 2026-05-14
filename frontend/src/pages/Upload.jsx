import api from "../api/axios";

export default function Upload() {

  const upload = async (e) => {
    const form = new FormData();

    form.append(
      "file",
      e.target.files[0]
    );

    await api.post(
      "/dataset/upload",
      form
    );

    alert("Uploaded");
  };

  return (
    <div className="p-10">
      <input
        type="file"
        onChange={upload}
      />
    </div>
  );
}