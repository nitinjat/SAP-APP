"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Box
} from "@mui/material";

import Grid from "@mui/material/Grid";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState("");
  const router = useRouter();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      router.push("/login");
    } else {
      load();
    }
  }, []);

  const load = async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Error loading posts", err);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this post?")) return;

    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >
        <Typography variant="h5">Posts (Admin)</Typography>

        <Box>
          <Button
            variant="contained"
            sx={{ mr: 2 }}
            onClick={() => router.push("/posts/new")}
          >
            Add New
          </Button>

          <Button
            color="error"
            variant="outlined"
            onClick={() => {
              localStorage.removeItem("isAdmin");
              router.push("/login");
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>

      {/* POSTS GRID */}
      <Grid container spacing={3}>
        {posts.map((p) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p._id}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>

              {p.image && (
                <CardMedia
                  component="img"
                  height="180"
                  image={p.image}
                  alt={p.title}
                />
              )}

              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {p.title}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {p.content?.replace(/<[^>]+>/g, "").substring(0, 80)}...
                </Typography>
                <Typography variant="caption" color="primary">
                  {p.category}
                </Typography>
              </CardContent>

              <CardActions>
                <Button
                  size="small"
                  onClick={() => router.push(`/posts/edit/${p._id}`)}
                >
                  Edit
                </Button>

                <Button
                  size="small"
                  color="error"
                  onClick={() => remove(p._id)}
                >
                  Delete
                </Button>
              </CardActions>

            </Card>
          </Grid>
        ))}
      </Grid>

    </Container>
  );
}