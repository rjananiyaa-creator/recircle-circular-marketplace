import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CO2_FACTORS,
  DEFAULT_INNOVATIONS,
  DEFAULT_LISTINGS,
  DEFAULT_PICKUPS,
  DEFAULT_REWARDS,
} from '../data/seedData';
import {
  InnovationProject,
  MaterialListing,
  MaterialType,
  PickupItem,
  PickupStage,
  RewardItem,
  UserRole,
} from '../types';

const STORAGE_KEYS = {
  role: 'recircle_role',
  listings: 'recircle_listings',
  requestedIds: 'recircle_requested_ids',
  pickups: 'recircle_pickups',
  innovations: 'recircle_innovations',
  rewards: 'recircle_rewards',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function useReCircleStore() {
  const [role, setRoleState] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.role);
      if (saved === 'generator' || saved === 'collector' || saved === 'innovator') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'generator';
  });

  const [customListings, setCustomListings] = useState<MaterialListing[]>(() =>
    readStorage<MaterialListing[]>(STORAGE_KEYS.listings, [])
  );

  const [requestedIds, setRequestedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.requestedIds, [])
  );

  const [pickups, setPickups] = useState<PickupItem[]>(() =>
    readStorage<PickupItem[]>(STORAGE_KEYS.pickups, DEFAULT_PICKUPS)
  );

  const [innovations, setInnovations] = useState<InnovationProject[]>(() =>
    readStorage<InnovationProject[]>(STORAGE_KEYS.innovations, DEFAULT_INNOVATIONS)
  );

  const [rewards, setRewards] = useState<RewardItem[]>(() =>
    readStorage<RewardItem[]>(STORAGE_KEYS.rewards, DEFAULT_REWARDS)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.role, role);
    } catch {
      // ignore
    }
  }, [role]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.listings, customListings);
  }, [customListings]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.requestedIds, requestedIds);
  }, [requestedIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.pickups, pickups);
  }, [pickups]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.innovations, innovations);
  }, [innovations]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.rewards, rewards);
  }, [rewards]);

  const listings = useMemo<MaterialListing[]>(() => {
    return [...customListings, ...DEFAULT_LISTINGS].map((item) => ({
      ...item,
      requested: requestedIds.includes(item.id) || item.requested,
    }));
  }, [customListings, requestedIds]);

  const setRole = useCallback((nextRole: UserRole) => {
    setRoleState(nextRole);
  }, []);

  const requestMaterial = useCallback(
    (listingId: string): MaterialListing | undefined => {
      const target = [...customListings, ...DEFAULT_LISTINGS].find(
        (l) => l.id === listingId
      );
      if (!target) return undefined;

      setRequestedIds((prev) =>
        prev.includes(listingId) ? prev : [...prev, listingId]
      );

      const collectorNames: Record<UserRole, string> = {
        generator: 'Assigned Local Hauler',
        collector: 'You (Collector)',
        innovator: 'You (Upcycler Studio)',
      };

      const newPickup: PickupItem = {
        id: 'pk_' + Date.now(),
        listingId: target.id,
        title: target.title,
        type: target.type,
        qty: target.qty,
        location: target.location,
        pickupTime: target.pickupTime,
        stage: 1,
        updated: 'Just now',
        collectorName: collectorNames[role],
      };

      setPickups((prev) => [newPickup, ...prev]);
      return target;
    },
    [customListings, role]
  );

  const addListing = useCallback(
    (input: Omit<MaterialListing, 'id' | 'requested' | 'isNew'>): MaterialListing => {
      const created: MaterialListing = {
        ...input,
        id: 'lst_custom_' + Date.now(),
        requested: false,
        isNew: true,
      };
      setCustomListings((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const advancePickupStage = useCallback((pickupId: string) => {
    setPickups((prev) =>
      prev.map((pk) => {
        if (pk.id !== pickupId) return pk;
        const nextStage = Math.min(3, pk.stage + 1) as PickupStage;
        return {
          ...pk,
          stage: nextStage,
          updated: 'Just now',
        };
      })
    );
  }, []);

  const cancelPickup = useCallback((pickupId: string) => {
    setPickups((prev) => {
      const target = prev.find((p) => p.id === pickupId);
      if (target?.listingId) {
        setRequestedIds((ids) => ids.filter((id) => id !== target.listingId));
      }
      return prev.filter((p) => p.id !== pickupId);
    });
  }, []);

  const toggleLikeInnovation = useCallback((id: string) => {
    setInnovations((prev) =>
      prev.map((proj) =>
        proj.id === id
          ? {
              ...proj,
              liked: !proj.liked,
              likes: proj.liked ? proj.likes - 1 : proj.likes + 1,
            }
          : proj
      )
    );
  }, []);

  const addInnovation = useCallback(
    (
      input: Omit<InnovationProject, 'id' | 'likes' | 'liked'>
    ): InnovationProject => {
      const created: InnovationProject = {
        ...input,
        id: 'inv_' + Date.now(),
        likes: 1,
        liked: true,
      };
      setInnovations((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const redeemReward = useCallback((rewardId: string): boolean => {
    let redeemedOk = false;
    setRewards((prev) =>
      prev.map((rw) => {
        if (rw.id === rewardId && !rw.redeemed) {
          redeemedOk = true;
          return { ...rw, redeemed: true };
        }
        return rw;
      })
    );
    return redeemedOk;
  }, []);

  const metrics = useMemo(() => {
    // Base verified historical community impact + active/verified user activity
    const verifiedPickups = pickups.filter((p) => p.stage === 3);
    const activePickups = pickups.filter((p) => p.stage < 3);

    const pickupKg = pickups.reduce((sum, p) => sum + p.qty, 0);
    const pickupCo2 = pickups.reduce(
      (sum, p) => sum + p.qty * CO2_FACTORS[p.type],
      0
    );

    const baseDivertedKg = 412;
    const baseCo2Kg = 768;

    const totalDivertedKg = baseDivertedKg + pickupKg;
    const totalCo2AvoidedKg = Math.round(baseCo2Kg + pickupCo2);

    const breakdown: Record<MaterialType, number> = {
      plastic: 112,
      paper: 140,
      ewaste: 28,
      metal: 44,
      organic: 62,
      textile: 26,
    };

    pickups.forEach((p) => {
      breakdown[p.type] = (breakdown[p.type] || 0) + p.qty;
    });

    // Circular Points economy:
    // Base starter balance (220 pts) + 40 per listed item + 30 per pickup + 50 per verified pickup + 25 per innovation
    const earnedPoints =
      220 +
      customListings.length * 40 +
      pickups.length * 30 +
      verifiedPickups.length * 50 +
      Math.max(0, innovations.length - DEFAULT_INNOVATIONS.length) * 25;

    const spentPoints = rewards
      .filter((r) => r.redeemed)
      .reduce((sum, r) => sum + r.pointsCost, 0);

    const pointsBalance = Math.max(0, earnedPoints - spentPoints);

    return {
      totalDivertedKg,
      totalCo2AvoidedKg,
      activePickupsCount: activePickups.length,
      verifiedPickupsCount: verifiedPickups.length,
      availableBatchKg: listings
        .filter((l) => !l.requested)
        .reduce((sum, l) => sum + l.qty, 0),
      breakdown,
      earnedPoints,
      spentPoints,
      pointsBalance,
    };
  }, [pickups, customListings.length, innovations.length, rewards, listings]);

  return {
    role,
    setRole,
    listings,
    pickups,
    innovations,
    rewards,
    metrics,
    requestMaterial,
    addListing,
    advancePickupStage,
    cancelPickup,
    toggleLikeInnovation,
    addInnovation,
    redeemReward,
  };
}
