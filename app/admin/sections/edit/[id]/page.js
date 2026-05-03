"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Container,
  TextField,
  Button,
  Typography
} from "@mui/material";

export default function EditSection() {
  const { id } = useParams();
  const router = useRouter();

  const [section, setSection] = useState(null);

  useEffect(() => {
    fetch("/api/sections")
      .then(res => res.json())
      .then(data => {
        const found = data.find(s => s._id === id);
        setSection(found);
      });
  }, [id]);

  const handleChange = (key, value) => {
    setSection({
      ...section,
      content: {
        ...section.content,
        [key]: value
      }
    });
  };

  const save = async () => {
    await fetch(`/api/sections/${id}`, {
      method: "PUT",
      body: JSON.stringify(section.content)
    });

    alert("Updated!");
    router.push("/admin/sections");
  };

  if (!section) return <p>Loading...</p>;

  return (
    <Container maxWidth="sm">
      <Typography variant="h5" mb={2}>
        Edit {section.type}
      </Typography>

      {/* ✅ HERO */}
      {section.type === "hero" && (
        <>
          <TextField
            fullWidth
            label="Title"
            margin="normal"
            value={section.content?.title || ""}
            onChange={(e) => handleChange("title", e.target.value)}
          />

          <TextField
            fullWidth
            label="Subtitle"
            margin="normal"
            value={section.content?.subtitle || ""}
            onChange={(e) => handleChange("subtitle", e.target.value)}
          />
        </>
      )}

      {/* ✅ SERVICES */}
      {section.type === "services" && (
        <>
          <TextField
            fullWidth
            label="Section Title"
            margin="normal"
            value={section.content?.title || ""}
            onChange={(e) => handleChange("title", e.target.value)}
          />

          {(section.content?.items || []).map((item, index) => (
            <div key={index}>
              <TextField
                fullWidth
                label="Service Name"
                margin="normal"
                value={item.name}
                onChange={(e) => {
                  const updated = [...section.content.items];
                  updated[index].name = e.target.value;
                  handleChange("items", updated);
                }}
              />

              <TextField
                fullWidth
                label="Description"
                margin="normal"
                value={item.desc}
                onChange={(e) => {
                  const updated = [...section.content.items];
                  updated[index].desc = e.target.value;
                  handleChange("items", updated);
                }}
              />
            </div>
          ))}

          <Button
            variant="outlined"
            onClick={() => {
              const updated = [
                ...(section.content?.items || []),
                { name: "", desc: "" }
              ];
              handleChange("items", updated);
            }}
          >
            + Add Service
          </Button>
        </>
      )}

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={save}
      >
        Save
      </Button>
    </Container>
  );
}