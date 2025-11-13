from rest_framework import generics, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Product, Category, Order
from .serializers import ProductSerializer, CategorySerializer, OrderSerializer


class ProductList(generics.ListAPIView):
    queryset = Product.objects.all().order_by("-created_at")
    serializer_class = ProductSerializer


class ProductDetail(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class CategoryList(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class CreateOrder(generics.CreateAPIView):
    serializer_class = OrderSerializer

    def create(self, request, *args, **kwargs):
        # In production: validate stock & payment
        return super().create(request, *args, **kwargs)


# Simple health-check
from rest_framework.decorators import api_view


@api_view(["GET"])
def ping(request):
    return Response({"status": "ok"})
