import random
from difflib import get_close_matches
from src.faq_tree import faq_tree

user_contexts = {}
FUZZY_THRESHOLD = 0.6

def update_user_context(user_id: str, topic: str, answer_key: str):
    context = user_contexts.get(user_id, {})
    context.update({
        "last_topic": topic,
        "last_answer_key": answer_key
    })
    user_contexts[user_id] = context

def match_keywords(message: str):
    message_lower = message.lower()
    best_match = None
    best_score = 0
    for topic, data in faq_tree.items():
        for kw in data["keywords"]:
            matches = get_close_matches(message_lower, [kw.lower()], n=1, cutoff=FUZZY_THRESHOLD)
            if matches:
                best_match = (topic, random.choice(data["answers"]))
                break
    return best_match if best_match else (None, None)

def get_follow_up(context: dict):
    last_key = context.get("last_answer_key")
    if last_key:
        for topic, data in faq_tree.items():
            for ans in data["answers"]:
                if ans.get("key") == last_key and ans.get("follow_up"):
                    next_topic = ans["follow_up"]
                    next_data = faq_tree.get(next_topic)
                    if next_data:
                        next_answer = random.choice(next_data["answers"])
                        return next_topic, next_answer
    return None, None

def find_answer(message: str, user_id: str):
    context = user_contexts.get(user_id, {"last_answer_key": None, "last_topic": None})
    next_topic, next_answer = get_follow_up(context)
    if next_answer:
        update_user_context(user_id, next_topic, next_answer["key"])
        return {
            "text": random.choice([
                next_answer["text"],
                next_answer["text"] + " Могу рассказать подробнее, если интересно.",
                "Конечно! " + next_answer["text"]
            ]),
            "topic": next_topic,
            "follow_up": next_answer.get("follow_up")
        }
    topic, answer = match_keywords(message)
    if answer:
        update_user_context(user_id, topic, answer["key"])
        return {
            "text": random.choice([
                answer["text"],
                "Вот что я могу сказать: " + answer["text"],
                answer["text"] + " Хотите узнать больше?"
            ]),
            "topic": topic,
            "follow_up": answer.get("follow_up")
        }
    return {
        "text": random.choice([
            "Извините, не совсем понял. Можете переформулировать?",
            "Хмм, сложно понять вопрос. Попробуйте спросить иначе.",
            "Я не уверен, о чём вы. Можете уточнить?"
        ]),
        "topic": None,
        "follow_up": None
    }
