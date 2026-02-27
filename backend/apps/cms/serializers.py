from rest_framework import serializers
from .models import HelpIndexPage, HelpDetailPage

class StreamFieldSerializer(serializers.Serializer):
    def to_representation(self, value):
        blocks = []
        for block in value:
            val = block.value
            if block.block_type == 'code':
                val = {'language': val['language'], 'code': val['code']}
            elif block.block_type == 'callout':
                val = {'type': val['type'], 'text': val['text'].source}
            elif block.block_type == 'image':
                val = val.file.url if val else None
            elif block.block_type == 'rich_text':
                val = val.source
                
            blocks.append({
                'id': block.id,
                'type': block.block_type,
                'value': val
            })
        return blocks

class HelpIndexSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    intro = serializers.CharField(source='intro.source', read_only=True)

    class Meta:
        model = HelpIndexPage
        fields = ['id', 'title', 'slug', 'intro', 'children']
        
    def get_children(self, obj):
        return HelpDetailPage.objects.live().descendant_of(obj).values('id', 'title', 'slug')

class HelpDetailSerializer(serializers.ModelSerializer):
    body = StreamFieldSerializer()

    class Meta:
        model = HelpDetailPage
        fields = ['id', 'title', 'slug', 'body']