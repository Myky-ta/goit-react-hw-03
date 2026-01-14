import Contact from "./Contact";

export default function ContactList({ contacts, onDelete }) {
  return (
    <ul>
      {contacts.map((c) => (
        <Contact
          key={c.id}
          id={c.id}
          name={c.name}
          number={c.number}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
