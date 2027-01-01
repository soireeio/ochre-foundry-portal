function withTimeout(query, timeoutMs) {
  let timer;
  return Promise.race([
    Promise.resolve(query),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Friends request timed out")), timeoutMs);
    })
  ]).finally(() => clearTimeout(timer));
}

export async function loadFriendsData(client, userId, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs;
  try {
    const friendsResult = await withTimeout(
      client.from("ochre_friends")
        .select("id,requester_id,addressee_id,status,created_at")
        .or("requester_id.eq." + userId + ",addressee_id.eq." + userId)
        .order("created_at", { ascending: false }),
      Math.max(0, deadline - Date.now())
    );
    if (friendsResult.error || !Array.isArray(friendsResult.data)) {
      return { rows: [], profiles: [], error: friendsResult.error || new Error("Invalid friends response") };
    }

    const rows = friendsResult.data;
    const friendIds = [...new Set(rows.flatMap((row) => [row.requester_id, row.addressee_id]).filter((id) => id !== userId))];
    if (!friendIds.length) return { rows, profiles: [], error: null };

    try {
      const profilesResult = await withTimeout(
        client.from("ochre_profiles").select("user_id,player_id,display_name").in("user_id", friendIds),
        Math.max(0, deadline - Date.now())
      );
      if (profilesResult.error) return { rows, profiles: [], error: profilesResult.error };
      return { rows, profiles: profilesResult.data || [], error: null };
    } catch (error) {
      return { rows, profiles: [], error };
    }
  } catch (error) {
    return { rows: [], profiles: [], error };
  }
}
