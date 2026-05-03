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
  }, []);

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

      {/* HERO FIELDS */}
      {section.type === "hero" && (
        <>
          <TextField
            fullWidth
            label="Title"
            margin="normal"
            value={section.content?.title || ""}
            onChange={e => handleChange("title", e.target.value)}
          />

          <TextField
            fullWidth
            label="Subtitle"
            margin="normal"
            value={section.content?.subtitle || ""}
            onChange={e => handleChange("subtitle", e.target.value)}
          />

          <TextField
            fullWidth
            label="Button Text"
            margin="normal"
            value={section.content?.buttonText || ""}
            onChange={e => handleChange("buttonText", e.target.value)}
          />
        </>
      )}

      {/* SERVICES FIELDS */}
      {section.type === "services" && (
        <>
          <TextField
            fullWidth
            label="Service 1"
            margin="normal"
            value={section.content?.s1 || ""}
            onChange={e => handleChange("s1", e.target.value)}
          />
          <TextField
            fullWidth
            label="Service 2"
            margin="normal"
            value={section.content?.s2 || ""}
            onChange={e => handleChange("s2", e.target.value)}
          />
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