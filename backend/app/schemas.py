from pydantic import BaseModel


class InteractionCreate(BaseModel):
    doctor: str
    hospital: str
    interaction_type: str
    interaction_date: str
    attendees: str
    topics_discussed: str
    materials_shared: str
    samples_distributed: str
    sentiment: str
    outcomes: str
    follow_up_actions: str