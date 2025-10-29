export default async function Page1({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return <div>{JSON.stringify(params, null, 2)}</div>;
}
