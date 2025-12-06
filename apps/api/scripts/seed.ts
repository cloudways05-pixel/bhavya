import "dotenv/config";
import { AppDataSource } from "../src/db/data-source";
import { User } from "../src/entities/User";
import { Profile } from "../src/entities/Profile";

async function main() {
  await AppDataSource.initialize();
  const userRepo = AppDataSource.getRepository(User);
  const profileRepo = AppDataSource.getRepository(Profile);

  const user = userRepo.create({ id: `u_${Date.now()}`, email: "demo@example.dev", role: "user" });
  await userRepo.save(user);

  const profile = profileRepo.create({
    id: `p_${Date.now()}`,
    user,
    displayName: "Demo User",
    age: 28,
    location: "Bengaluru",
    religion: "Hindu",
    community: "Lingayat",
    caste: "",
    education: "B.Tech",
    profession: "Engineer",
    heightCm: 172,
  });
  await profileRepo.save(profile);

  // eslint-disable-next-line no-console
  console.log("Seeded 1 user and 1 profile");
  await AppDataSource.destroy();
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

