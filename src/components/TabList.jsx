export default function TabList({ tabs }) {
  const tabList = tabs.map((tab) => {
    const IconComponent = tab.icon;
    return (
      <button key={tab.id}>
        <span>
          <IconComponent className="icon" />
        </span>
        {tab.label}
      </button>
    );
  });
  return <div className="tabList">{tabList}</div>;
}
