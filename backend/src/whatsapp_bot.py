from twilio.rest import Client

account_sid = "ACbad8ca5651059fd6cf91a17be035814f"
auth_token = "e047454ac72643371484ca180bb8e7a0"
client = Client(account_sid, auth_token)

def send_whatsapp_message(to_number, message_body):
    message = client.messages.create(
        from_='whatsapp:+14155238886',
        body=message_body,
        to=f'whatsapp:{to_number}'
    )
    return message.sid


# --------------------- Analytics Endpoint ---------------------


