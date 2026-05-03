// "use client";

// import { useEffect, useState } from "react";
// import {
//   DndContext,
//   closestCenter
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   verticalListSortingStrategy
// } from "@dnd-kit/sortable";

// export default function SectionsAdmin() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     fetch("/api/sections")
//       .then(res => res.json())
//       .then(setItems);
//   }, []);

//   const handleDragEnd = (event) => {
//     const { active, over } = event;

//     if (active.id !== over.id) {
//       const oldIndex = items.findIndex(i => i._id === active.id);
//       const newIndex = items.findIndex(i => i._id === over.id);

//       setItems(arrayMove(items, oldIndex, newIndex));
//     }
//   };

//   const save = async () => {
//     await fetch("/api/sections", {
//       method: "POST",
//       body: JSON.stringify(items)
//     });
//     alert("Order saved");
//   };

//   return (
//     <div>
//       <h2>Reorder Sections</h2>

//       <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//         <SortableContext items={items.map(i => i._id)} strategy={verticalListSortingStrategy}>

//           {items.map(item => (
//             <div key={item._id} style={{
//               padding: 15,
//               margin: 10,
//               background: "white",
//               border: "1px solid #ddd"
//             }}>
//               {item.type}
//             </div>
//           ))}

//         </SortableContext>
//       </DndContext>

//       <button onClick={save}>Save Order</button>
//     </div>
//   );
// }


"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import {
  Container,
  Paper,
  Typography,
  Button,
  Box
} from "@mui/material";

import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

// 🔹 Sortable Item
function SortableItem({ id, label }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <Paper
      ref={setNodeRef}
      style={style}
      sx={{
        p: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: 2,
        boxShadow: 2,
        cursor: "grab"
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <DragIndicatorIcon {...attributes} {...listeners} />
        <Typography sx={{ textTransform: "capitalize" }}>
          {label}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function SectionsAdmin() {
  const [items, setItems] = useState([]);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  // ✅ DEFINE FUNCTIONS FIRST
  const loadSections = async () => {
    const res = await fetch("/api/sections");
    const data = await res.json();
    setItems(data);
  };

  const remove = async (id) => {
    if (!confirm("Delete this section?")) return;

    await fetch(`/api/sections/${id}`, {
      method: "DELETE"
    });

    setItems(prev => prev.filter(i => i._id !== id));
  };

  const createSection = async (type) => {
    const res = await fetch("/api/sections", {
      method: "POST",
      body: JSON.stringify({
        type,
        category: "home",
        order: items.length,
        content: getDefaultContent(type)
      })
    });

    const newSection = await res.json();
    setItems(prev => [...prev, newSection]);
  };

  const getDefaultContent = (type) => {
    switch (type) {
      case "hero":
        return {
          title: "Hero Title",
          subtitle: "Hero subtitle",
          buttonText: "Get Started",
          bgImage: "/uploads/hero.jpg"
        };

      case "services":
        return {
          title: "Our Services",
          items: [
            { name: "GST Filing", desc: "Professional GST services" },
            { name: "Income Tax", desc: "Save tax smartly" }
          ]
        };

      case "blogs":
        return {
          title: "Latest Blogs"
        };

      default:
        return {};
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = items.findIndex(i => i._id === active.id);
      const newIndex = items.findIndex(i => i._id === over.id);
      setItems(arrayMove(items, oldIndex, newIndex));
    }
  };

  const saveOrder = async () => {
    await fetch("/api/sections", {
      method: "POST",
      body: JSON.stringify(items)
    });

    alert("✅ Order saved");
  };

  // ✅ SINGLE useEffect
  useEffect(() => {
    setMounted(true);
    loadSections();
  }, []);

  // ✅ hydration fix
  if (!mounted) return null;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>

      <Typography variant="h5" mb={2}>
        Manage Sections
      </Typography>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map(i => i._id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map(item => (
            <Box key={item._id} sx={{ mb: 2 }}>

              <SortableItem id={item._id} label={item.type} />

              <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() =>
                    router.push(`/admin/sections/edit/${item._id}`)
                  }
                >
                  Edit
                </Button>

                <Button
                  size="small"
                  color="error"
                  variant="contained"
                  onClick={() => remove(item._id)}
                >
                  Delete
                </Button>
              </Box>

            </Box>
          ))}
        </SortableContext>
      </DndContext>

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={saveOrder}
      >
        Save Order
      </Button>

      <Typography mt={3} mb={1}>
        Add New Section
      </Typography>

      <Box sx={{ display: "flex", gap: 1 }}>
        <Button onClick={() => createSection("hero")}>Hero</Button>
        <Button onClick={() => createSection("services")}>Services</Button>
        <Button onClick={() => createSection("blogs")}>Blogs</Button>
      </Box>

    </Container>
  );
}