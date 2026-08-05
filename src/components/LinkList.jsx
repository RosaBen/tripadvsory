export default function LinkList({ links }) {
  const linkList = links.map((link) => {
    const IconComponent = link.icon;
    return (
      <a href="#" key={link.id} target="_blank" rel="noopener noreferrer">
        <span>
          <IconComponent className="icon" />
        </span>
        {link.label}
      </a>
    );
  });

  return <div className="linkList">{linkList}</div>;
}
