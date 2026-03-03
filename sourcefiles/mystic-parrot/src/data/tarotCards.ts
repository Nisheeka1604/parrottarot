export interface TarotCard {
  id: number;
  name: string;
  arcana: 'major' | 'minor';
  suit?: string;
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  imageUrl: string;
}

export const tarotCards: TarotCard[] = [
  // Major Arcana (0-21)
  {
    id: 0,
    name: "The Fool",
    arcana: "major",
    keywords: ["beginnings", "innocence", "spontaneity", "free spirit"],
    uprightMeaning: "New beginnings await you. Embrace the unknown with childlike wonder and trust in the journey ahead. Take that leap of faith - the universe will catch you.",
    reversedMeaning: "You may be holding back due to fear of the unknown. Recklessness or naivety could be clouding your judgment. Ground yourself before making hasty decisions.",
    imageUrl: "/images/cards/fool.svg"
  },
  {
    id: 1,
    name: "The Magician",
    arcana: "major",
    keywords: ["manifestation", "resourcefulness", "power", "inspired action"],
    uprightMeaning: "You possess all the tools and resources needed to manifest your desires. Channel your willpower and focus your energy - you are the architect of your reality.",
    reversedMeaning: "Your talents may be untapped or misused. Watch for manipulation or trickery, either from others or self-deception. Realign your intentions with your higher purpose.",
    imageUrl: "/images/cards/magician.svg"
  },
  {
    id: 2,
    name: "The High Priestess",
    arcana: "major",
    keywords: ["intuition", "sacred knowledge", "divine feminine", "subconscious"],
    uprightMeaning: "Trust your inner voice and the wisdom that flows from within. Secrets may be revealed through dreams and intuition. Embrace the mystery and look beyond the surface.",
    reversedMeaning: "You may be ignoring your intuition or suppressing your inner voice. Hidden truths need to surface. Reconnect with your spiritual self and trust your instincts.",
    imageUrl: "/images/cards/high-priestess.svg"
  },
  {
    id: 3,
    name: "The Empress",
    arcana: "major",
    keywords: ["femininity", "beauty", "nature", "abundance"],
    uprightMeaning: "Abundance and creativity flow through you. Nurture yourself and others. Connect with nature and embrace the fertile energy surrounding your endeavors.",
    reversedMeaning: "You may be neglecting self-care or feeling creatively blocked. Dependency issues or smothering behavior could be present. Find balance in giving and receiving.",
    imageUrl: "/images/cards/empress.svg"
  },
  {
    id: 4,
    name: "The Emperor",
    arcana: "major",
    keywords: ["authority", "structure", "control", "fatherhood"],
    uprightMeaning: "Take command of your situation with confidence and authority. Structure and discipline will lead to success. You have the power to create lasting foundations.",
    reversedMeaning: "Excessive control or rigidity may be causing problems. Authority figures could be challenging you, or you may be struggling with your own power. Flexibility is needed.",
    imageUrl: "/images/cards/emperor.svg"
  },
  {
    id: 5,
    name: "The Hierophant",
    arcana: "major",
    keywords: ["spiritual wisdom", "tradition", "conformity", "morality"],
    uprightMeaning: "Seek guidance from traditional wisdom or a spiritual mentor. This is a time for learning established practices and finding meaning in ritual and community.",
    reversedMeaning: "You may be questioning traditions or feeling restricted by conventional beliefs. Trust your own spiritual path, even if it differs from the mainstream.",
    imageUrl: "/images/cards/hierophant.svg"
  },
  {
    id: 6,
    name: "The Lovers",
    arcana: "major",
    keywords: ["love", "harmony", "relationships", "choices"],
    uprightMeaning: "A significant relationship or choice lies before you. Harmony and union are possible when you align your heart with your values. Choose with both love and wisdom.",
    reversedMeaning: "Disharmony in relationships or inner conflict about values may be present. A difficult choice requires you to examine what truly matters to your heart and soul.",
    imageUrl: "/images/cards/lovers.svg"
  },
  {
    id: 7,
    name: "The Chariot",
    arcana: "major",
    keywords: ["willpower", "determination", "success", "direction"],
    uprightMeaning: "Victory through determination and willpower. Harness opposing forces within yourself and drive forward with confidence. You have the strength to overcome obstacles.",
    reversedMeaning: "Loss of direction or control. Internal conflicts may be pulling you apart. Reestablish your focus and find the balance needed to move forward purposefully.",
    imageUrl: "/images/cards/chariot.svg"
  },
  {
    id: 8,
    name: "Strength",
    arcana: "major",
    keywords: ["courage", "patience", "compassion", "inner strength"],
    uprightMeaning: "True strength comes from within - through patience, compassion, and gentle persistence. Tame your inner beasts with love, not force. Your spirit is more powerful than you know.",
    reversedMeaning: "Self-doubt or fear may be weakening your resolve. You might be using force when gentleness is needed, or feeling powerless. Reconnect with your inner courage.",
    imageUrl: "/images/cards/strength.svg"
  },
  {
    id: 9,
    name: "The Hermit",
    arcana: "major",
    keywords: ["soul-searching", "introspection", "solitude", "inner guidance"],
    uprightMeaning: "A period of solitude and reflection is calling. Seek wisdom within through meditation and self-examination. Your inner light will guide you through the darkness.",
    reversedMeaning: "Excessive isolation or avoidance of necessary self-reflection. You may be withdrawing too much or refusing to look within. Balance solitude with connection.",
    imageUrl: "/images/cards/hermit.svg"
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    arcana: "major",
    keywords: ["good luck", "karma", "destiny", "cycles"],
    uprightMeaning: "The wheel turns in your favor. Change and good fortune are on the horizon. Embrace the cycles of life and trust that what goes around comes around.",
    reversedMeaning: "Bad luck or resistance to change. You may feel the wheel turning against you. Remember that all cycles shift - this too shall pass. Stay centered in the storm.",
    imageUrl: "/images/cards/wheel-of-fortune.svg"
  },
  {
    id: 11,
    name: "Justice",
    arcana: "major",
    keywords: ["fairness", "truth", "law", "cause and effect"],
    uprightMeaning: "Truth and fairness will prevail. Take responsibility for your actions and their consequences. Legal matters may be favorable. Seek balance and make ethical choices.",
    reversedMeaning: "Injustice or dishonesty may be at play. You might be avoiding accountability or experiencing unfair treatment. Examine where balance has been lost.",
    imageUrl: "/images/cards/justice.svg"
  },
  {
    id: 12,
    name: "The Hanged Man",
    arcana: "major",
    keywords: ["pause", "surrender", "new perspective", "sacrifice"],
    uprightMeaning: "A willing pause brings new perspective. Surrender to the present moment and see things from a different angle. What seems like a setback is actually enlightenment in disguise.",
    reversedMeaning: "Stalling or resistance to necessary sacrifice. You may be delaying inevitable decisions or refusing to see another perspective. Release what no longer serves you.",
    imageUrl: "/images/cards/hanged-man.svg"
  },
  {
    id: 13,
    name: "Death",
    arcana: "major",
    keywords: ["endings", "transformation", "transition", "letting go"],
    uprightMeaning: "Profound transformation is occurring. An ending clears the way for new beginnings. Release the old with grace - death of the old self births something beautiful.",
    reversedMeaning: "Resistance to necessary change or fear of transformation. You may be clinging to what must end. The more you resist, the more painful the transition becomes.",
    imageUrl: "/images/cards/death.svg"
  },
  {
    id: 14,
    name: "Temperance",
    arcana: "major",
    keywords: ["balance", "moderation", "patience", "purpose"],
    uprightMeaning: "Find your middle path through patience and moderation. Blend opposing forces into harmony. Your angels guide you toward purpose and balance in all things.",
    reversedMeaning: "Imbalance or excess in some area of life. You may be rushing or lacking patience. Restore equilibrium through conscious moderation and self-care.",
    imageUrl: "/images/cards/temperance.svg"
  },
  {
    id: 15,
    name: "The Devil",
    arcana: "major",
    keywords: ["shadow self", "attachment", "addiction", "materialism"],
    uprightMeaning: "Examine your attachments and shadow aspects. What chains bind you? You have more power than you realize - the bonds that hold you are illusions of your own making.",
    reversedMeaning: "Breaking free from bondage and negative patterns. You are releasing attachments and reclaiming your power. The shadows are being brought into the light.",
    imageUrl: "/images/cards/devil.svg"
  },
  {
    id: 16,
    name: "The Tower",
    arcana: "major",
    keywords: ["sudden change", "upheaval", "revelation", "awakening"],
    uprightMeaning: "Sudden upheaval destroys false structures. Though shocking, this destruction clears away illusions. From the rubble, truth and authentic foundations can emerge.",
    reversedMeaning: "Resisting necessary destruction or prolonging inevitable collapse. You may be in denial about unstable foundations. Sometimes we must let things fall to rebuild stronger.",
    imageUrl: "/images/cards/tower.svg"
  },
  {
    id: 17,
    name: "The Star",
    arcana: "major",
    keywords: ["hope", "faith", "renewal", "serenity"],
    uprightMeaning: "Hope and healing pour down upon you. After the storm comes renewal and peace. Trust in the universe and let your inner light shine. Your wishes are being heard.",
    reversedMeaning: "Loss of hope or faith. You may be feeling disconnected from your spiritual source. Even in darkness, the stars still shine - look up and reconnect with hope.",
    imageUrl: "/images/cards/star.svg"
  },
  {
    id: 18,
    name: "The Moon",
    arcana: "major",
    keywords: ["illusion", "fear", "anxiety", "subconscious"],
    uprightMeaning: "Navigate the realm of dreams and illusions. Not all is as it seems. Trust your intuition to guide you through uncertainty. Hidden truths emerge under the moon's glow.",
    reversedMeaning: "Clarity emerging from confusion. Fears and anxieties are being released. You are beginning to see through illusions and access deeper truths.",
    imageUrl: "/images/cards/moon.svg"
  },
  {
    id: 19,
    name: "The Sun",
    arcana: "major",
    keywords: ["positivity", "success", "vitality", "joy"],
    uprightMeaning: "Radiant joy and success illuminate your path. Everything is coming together beautifully. Embrace this time of positivity, vitality, and childlike happiness.",
    reversedMeaning: "Temporary clouds dim your inner sun. Optimism may be wavering or success delayed. Your light still shines - it just needs rediscovering. Seek joy actively.",
    imageUrl: "/images/cards/sun.svg"
  },
  {
    id: 20,
    name: "Judgement",
    arcana: "major",
    keywords: ["rebirth", "inner calling", "absolution", "reflection"],
    uprightMeaning: "A spiritual awakening calls you to a higher purpose. Reflect on your journey and answer the call to transformation. Forgiveness and renewal are yours.",
    reversedMeaning: "Self-doubt blocking your calling or failure to learn from the past. You may be too harsh in self-judgment. Listen for the call you've been ignoring.",
    imageUrl: "/images/cards/judgement.svg"
  },
  {
    id: 21,
    name: "The World",
    arcana: "major",
    keywords: ["completion", "accomplishment", "travel", "harmony"],
    uprightMeaning: "A cycle completes and wholeness is achieved. Celebrate your accomplishments and the wisdom gained. The world opens before you - dance in harmony with the universe.",
    reversedMeaning: "Incompletion or delayed success. You may be close to the finish line but something holds you back. Identify the missing piece to complete this cycle.",
    imageUrl: "/images/cards/world.svg"
  }
];

export const getRandomCards = (count: number): TarotCard[] => {
  const shuffled = [...tarotCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getCardOrientation = (): 'upright' | 'reversed' => {
  return Math.random() > 0.5 ? 'upright' : 'reversed';
};
