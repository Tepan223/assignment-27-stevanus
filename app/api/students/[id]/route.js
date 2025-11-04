import { students } from "../data";

export async function PUT(req, context) {
  const { id } = await context.params;
  const body = await req.json();
  const index = students.findIndex((s) => s.id == id);

  if (index === -1) {
    return Response.json({ message: "Not Found" }, { status: 404 });
  }

  students[index] = { ...students[index], ...body };
  return Response.json(students[index]);
}

export async function DELETE(req, context) {
  const { id } = await context.params;
  const index = students.findIndex((s) => s.id == id);

  if (index === -1) {
    return Response.json({ message: "Not Found" }, { status: 404 });
  }

  students.splice(index, 1);
  return Response.json({ message: "Deleted" });
}
