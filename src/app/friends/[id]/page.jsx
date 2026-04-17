import FriendsDetailsCard from "@/components/FriendsDtlsCard/FriendsDetailsCard";

const FriendsDetailsPage = async ({ params }) => {
  const { id } = await params;

  const res = await fetch("http://localhost:3000/data.json");
  const data = await res.json();

  const expectedFriend = data.find((f) => f.id == id);

  if (!expectedFriend) {
    return <h2>Friend not found</h2>;
  }

  return (
    <div className="p-10">
     < FriendsDetailsCard  expectedFriend={expectedFriend} ></FriendsDetailsCard>
    </div>
  );
};

export default FriendsDetailsPage;