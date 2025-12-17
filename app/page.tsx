"use client";

import AddHabitForm from "@/components/add-habit-form";
import useHabitStore from "@/store/store";
import { Box, Container, Typography } from "@mui/material";

export default function Home() {
  const store = useHabitStore();
  console.log(store);
  return (
    <Container maxWidth="md">
      <Box>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Dipu Shrestha
        </Typography>
        <AddHabitForm />
      </Box>
    </Container>
  );
}
