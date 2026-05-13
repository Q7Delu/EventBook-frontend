function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mt-2 mb-4">
      <h2>{title}</h2>
      <p className="text-muted">{subtitle}</p>
    </div>
  );
}

export default PageTitle;