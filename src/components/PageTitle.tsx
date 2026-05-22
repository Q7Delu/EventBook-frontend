function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="page-title mt-3 mb-4">
      <h2>{title}</h2>
      <p className="mb-0">{subtitle}</p>
    </div>
  );
}

export default PageTitle;